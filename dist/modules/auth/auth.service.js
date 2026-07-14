"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const error_response_1 = require("../../Utils/response/error.response");
const user_model_1 = __importDefault(require("../../DB/models/user.model"));
const user_repo_1 = require("../../DB/repositories/user.repo");
const hash_1 = require("../../Utils/security/hash");
const encryption_1 = require("../../Utils/security/encryption");
const email_events_1 = require("../../Utils/email/email.events");
const config_service_1 = require("../../config/config.service");
const generateOTP_1 = require("../../Utils/security/generateOTP");
const token_1 = require("../../Utils/services/token");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
const redis_service_1 = require("../../DB/redis.service");
const google_auth_library_1 = require("google-auth-library");
const notifications_service_1 = require("../../Utils/services/notifications.service");
class AuthenticationService {
    _userRepo = new user_repo_1.UserRepository(user_model_1.default);
    _tokenService;
    constructor() {
        this._tokenService = new token_1.TokenService();
    }
    signUp = async (req, res) => {
        const { firstName, lastName, email, password, phone } = req.body;
        const hashedPassword = await (0, hash_1.generateHash)(password);
        const encryptedPhone = phone ? await (0, encryption_1.encrypt)(phone) : null;
        const userExists = await this._userRepo.findOne({ filter: { email } });
        if (userExists) {
            throw new error_response_1.ConflictException("User Already Exists");
        }
        const otp = await (0, generateOTP_1.generateOTP)();
        const user = await this._userRepo.create({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            phone: encryptedPhone,
            confirmEmailOTP: await (0, hash_1.generateHash)(otp),
            provider: auth_enums_1.ProviderEnum.SYSTEM,
        });
        try {
            email_events_1.emailEventEmitter.emit("ConfirmEmail", {
                to: user.email,
                firstName: user.firstName,
                otp,
            });
        }
        catch (error) {
            console.error("[auth] verification email dispatch failed:", error);
        }
        return res.status(201).json({ message: "User registered successfully", data: { user } });
    };
    confirmEmail = async (req, res) => {
        const { email, otp } = req.body;
        const userExists = await this._userRepo.findOne({
            filter: {
                email,
                confirmEmailOTP: { $exists: true },
                confirmedAt: { $exists: false },
            },
        });
        if (!userExists) {
            throw new error_response_1.ConflictException("User Not Exist or Email Already Confirmed");
        }
        const isOTPValid = await (0, hash_1.compareHash)(otp, userExists.confirmEmailOTP);
        if (!isOTPValid) {
            throw new error_response_1.ConflictException("Invalid OTP");
        }
        await this._userRepo.updateOne({
            filter: { email },
            update: {
                $set: { confirmedAt: new Date() },
                $unset: { confirmEmailOTP: 1 },
            },
        });
        return res.status(200).json({ message: "Email confirmed successfully" });
    };
    login = async (req, res) => {
        const { email, password, FCM } = req.body;
        const user = await this._userRepo.findOne({ filter: { email } });
        if (!user) {
            throw new error_response_1.ConflictException("User Not Found");
        }
        if (!user.confirmedAt) {
            throw new error_response_1.ConflictException("Email Not Confirmed");
        }
        if (!user.password) {
            throw new error_response_1.BadRequestException("Please use Google login for this account");
        }
        const isPasswordValid = await (0, hash_1.compareHash)(password, user.password);
        if (!isPasswordValid) {
            throw new error_response_1.ConflictException("Invalid Password");
        }
        if (FCM) {
            await (0, redis_service_1.addFCMToken)({ userId: user._id, token: FCM });
            const tokens = await (0, redis_service_1.getFCMTokens)({ userId: user._id });
            if (tokens.length > 1) {
                await notifications_service_1.notifications.sendNotifications({ tokens: tokens.filter((token) => token !== FCM),
                    data: { title: "Logged In Successfully", body: `New Login at ${new Date()}` } });
            }
            await notifications_service_1.notifications.sendNotification({ token: FCM,
                data: { title: "Logged In Successfully", body: `New Login at ${new Date()}` } });
        }
        const userCredentials = await this._tokenService.getNewLoginCredentials(user);
        return res.status(200).json({ message: "Logged in successfully", data: { userCredentials } });
    };
    verifyGoogleAccount = async (idToken) => {
        const client = new google_auth_library_1.OAuth2Client(config_service_1.GOOGLE_CLIENT_ID);
        const ticket = await client.verifyIdToken({
            idToken,
            audience: config_service_1.GOOGLE_CLIENT_ID,
        });
        const payload = ticket.getPayload();
        if (!payload) {
            throw new error_response_1.BadRequestException("Invalid Google Token");
        }
        return payload;
    };
    loginWithGoogle = async (req, res) => {
        const { idToken } = req.body;
        const googleUser = await this.verifyGoogleAccount(idToken);
        if (!googleUser.email || !googleUser.email_verified) {
            throw new error_response_1.BadRequestException("Email Not Verified By Google");
        }
        const user = await this._userRepo.findOne({ filter: { email: googleUser.email } });
        if (user) {
            if (user.provider !== auth_enums_1.ProviderEnum.GOOGLE) {
                throw new error_response_1.ConflictException("This email is registered with another login provider.");
            }
            const userCredentials = await this._tokenService.getNewLoginCredentials(user);
            return res.status(200).json({ message: "Logged in successfully", data: { userCredentials } });
        }
        const newUser = await this._userRepo.create({
            firstName: googleUser.given_name ?? "",
            lastName: googleUser.family_name ?? "",
            email: googleUser.email,
            profilePicture: googleUser.picture ?? null,
            provider: auth_enums_1.ProviderEnum.GOOGLE,
            confirmedAt: new Date(),
        });
        const userCredentials = await this._tokenService.getNewLoginCredentials(newUser);
        return res.status(201).json({ message: "Account created successfully", data: { userCredentials } });
    };
    forgotPassword = async (req, res) => {
        const { email } = req.body;
        const user = await this._userRepo.findOne({ filter: { email } });
        if (!user) {
            throw new error_response_1.ConflictException("User Not Found");
        }
        const otp = await (0, generateOTP_1.generateOTP)();
        await this._userRepo.updateOne({
            filter: { email },
            update: {
                $set: { resetPasswordOTP: await (0, hash_1.generateHash)(otp) },
            },
        });
        try {
            email_events_1.emailEventEmitter.emit("ForgotPassword", {
                to: user.email,
                firstName: user.firstName,
                otp,
            });
        }
        catch (error) {
            console.error("[auth] forgot password email dispatch failed:", error);
        }
        return res.status(200).json({ message: "Password reset OTP sent successfully" });
    };
    resetPassword = async (req, res) => {
        const { email, otp, newPassword } = req.body;
        const user = await this._userRepo.findOne({
            filter: { email, resetPasswordOTP: { $exists: true } },
        });
        if (!user) {
            throw new error_response_1.ConflictException("Invalid or expired password reset request");
        }
        const isOTPValid = await (0, hash_1.compareHash)(otp, user.resetPasswordOTP);
        if (!isOTPValid) {
            throw new error_response_1.ConflictException("Invalid OTP");
        }
        const hashedPassword = await (0, hash_1.generateHash)(newPassword);
        await this._userRepo.updateOne({
            filter: { email },
            update: {
                $set: { password: hashedPassword },
                $unset: { resetPasswordOTP: 1 },
            },
        });
        return res.status(200).json({ message: "Password reset successfully" });
    };
    resendOtp = async (req, res) => {
        const { email } = req.body;
        const user = await this._userRepo.findOne({ filter: { email } });
        if (!user) {
            throw new error_response_1.ConflictException("User Not Found");
        }
        if (user.confirmedAt) {
            throw new error_response_1.ConflictException("Email already confirmed");
        }
        const otp = await (0, generateOTP_1.generateOTP)();
        await this._userRepo.updateOne({
            filter: { email },
            update: {
                $set: { confirmEmailOTP: await (0, hash_1.generateHash)(otp) },
            },
        });
        try {
            email_events_1.emailEventEmitter.emit("ConfirmEmail", {
                to: user.email,
                firstName: user.firstName,
                otp,
            });
        }
        catch (error) {
            console.error("[auth] resend OTP email dispatch failed:", error);
        }
        return res.status(200).json({ message: "OTP resent successfully" });
    };
    logoutWithRedis = async (req, res) => {
        const { flag } = req.body;
        const userId = req.decoded?.id;
        const jti = req.decoded?.jti;
        if (!userId) {
            throw new error_response_1.BadRequestException("User is not authenticated");
        }
        if (!jti) {
            throw new error_response_1.BadRequestException("Invalid token payload");
        }
        switch (flag) {
            case auth_enums_1.LogoutTypeEnum.CURRENTDEVICE:
                await Promise.all([
                    (0, redis_service_1.revokeToken)({
                        userId,
                        jti,
                        ttl: Number(config_service_1.ACCESS_TOKEN_EXPIRES),
                        tokenType: auth_enums_1.TokenTypeEnum.ACCESS,
                    }),
                    (0, redis_service_1.revokeToken)({
                        userId,
                        jti,
                        ttl: Number(config_service_1.REFRESH_TOKEN_EXPIRES),
                        tokenType: auth_enums_1.TokenTypeEnum.REFRESH,
                    }),
                ]);
                break;
            case auth_enums_1.LogoutTypeEnum.ALLDEVICES:
                await (0, redis_service_1.revokeAllUserTokens)({
                    userId,
                    ttl: Math.max(Number(config_service_1.ACCESS_TOKEN_EXPIRES), Number(config_service_1.REFRESH_TOKEN_EXPIRES)),
                });
                break;
            default:
                throw new error_response_1.BadRequestException("Invalid logout flag");
        }
        return res.status(200).json({
            message: "Logged out successfully",
            data: { flag },
        });
    };
}
exports.default = new AuthenticationService();
//# sourceMappingURL=auth.service.js.map