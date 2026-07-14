import { Request, Response } from "express";
import { BadRequestException, ConflictException } from "../../Utils/response/error.response";
import {
  ConfirmEmailDto,
  ForgotPasswordDto,
  GoogleLoginDto,
  LoginDto,
  ResendOtpDto,
  ResetPasswordDto,
  SignUpDto,
} from "./auth.dto";
import UserModel, { UserDocument } from "../../DB/models/user.model";
import { UserRepository } from "../../DB/repositories/user.repo";
import { compareHash, generateHash } from "../../Utils/security/hash";
import { encrypt } from "../../Utils/security/encryption";
import { emailEventEmitter } from "../../Utils/email/email.events";
import {
  ACCESS_TOKEN_EXPIRES,
  GOOGLE_CLIENT_ID,
  OTP_EXPIRES,
  REFRESH_TOKEN_EXPIRES,
} from "../../config/config.service";
import { generateOTP } from "../../Utils/security/generateOTP";
import { TokenService } from "../../Utils/services/token";
import { LogoutTypeEnum, ProviderEnum, TokenTypeEnum } from "../../Utils/enums/auth.enums";
import { addFCMToken, getFCMTokens, revokeAllUserTokens, revokeToken } from "../../DB/redis.service";
import { OAuth2Client, TokenPayload } from "google-auth-library";
import { notifications } from "../../Utils/services/notifications.service";

class AuthenticationService {
  private readonly _userRepo = new UserRepository(UserModel);
  private readonly _tokenService: TokenService;

  constructor() {
    this._tokenService = new TokenService();
  }

  signUp = async (req: Request, res: Response): Promise<Response> => {
    const { firstName, lastName, email, password, phone }: SignUpDto = req.body;
    const hashedPassword = await generateHash(password);
    const encryptedPhone = phone ? await encrypt(phone) : null;
    const userExists = await this._userRepo.findOne({ filter: { email } });

    if (userExists) {
      throw new ConflictException("User Already Exists");
    }

    const otp = await generateOTP();

    const user: UserDocument = await this._userRepo.create({
      firstName,
      lastName,
      email,
      password: hashedPassword,
      phone: encryptedPhone,
      confirmEmailOTP: await generateHash(otp),
      provider: ProviderEnum.SYSTEM,
    });

    try {
      emailEventEmitter.emit("ConfirmEmail", {
        to: user.email,
        firstName: user.firstName,
        otp,
      });
    } catch (error) {
      console.error("[auth] verification email dispatch failed:", error);
    }

    return res.status(201).json({ message: "User registered successfully", data: { user } });
  };
  confirmEmail = async (req: Request, res: Response): Promise<Response> => {
    const { email, otp }: ConfirmEmailDto = req.body;
    const userExists = await this._userRepo.findOne({
      filter: {
        email,
        confirmEmailOTP: { $exists: true },
        confirmedAt: { $exists: false },
      },
    });

    if (!userExists) {
      throw new ConflictException("User Not Exist or Email Already Confirmed");
    }

    const isOTPValid = await compareHash(otp, userExists.confirmEmailOTP as string);
    if (!isOTPValid) {
      throw new ConflictException("Invalid OTP");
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
  login = async (req: Request, res: Response): Promise<Response> => {
    const { email, password , FCM }: LoginDto = req.body;
    const user = await this._userRepo.findOne({ filter: { email } });
    if (!user) {
      throw new ConflictException("User Not Found");
    }
    if (!user.confirmedAt) {
      throw new ConflictException("Email Not Confirmed");
    }
    if (!user.password) {
      throw new BadRequestException("Please use Google login for this account");
    }
    const isPasswordValid = await compareHash(password, user.password);
    if (!isPasswordValid) {
      throw new ConflictException("Invalid Password");
    }
    
    if (FCM) {
      await addFCMToken({ userId: user._id, token: FCM });
      const tokens = await getFCMTokens({ userId: user._id });
      if(tokens.length > 1){
        await notifications.sendNotifications(
          {tokens: tokens.filter((token) => token !== FCM),
           data: {title: "Logged In Successfully", body: `New Login at ${new Date()}`}},
        );
      }
      await notifications.sendNotification(
        {token: FCM,
         data: {title: "Logged In Successfully", body: `New Login at ${new Date()}`}},
      );
    }

    const userCredentials = await this._tokenService.getNewLoginCredentials(user);
    return res.status(200).json({ message: "Logged in successfully", data: { userCredentials } });
  };
  verifyGoogleAccount = async (idToken: string): Promise<TokenPayload> => {
    const client = new OAuth2Client(GOOGLE_CLIENT_ID);
    const ticket = await client.verifyIdToken({
      idToken,
      audience: GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload) {
      throw new BadRequestException("Invalid Google Token");
    }

    return payload;
  };
  loginWithGoogle = async (req: Request, res: Response): Promise<Response> => {
    const { idToken }: GoogleLoginDto = req.body;
    const googleUser = await this.verifyGoogleAccount(idToken);

    if (!googleUser.email || !googleUser.email_verified) {
      throw new BadRequestException("Email Not Verified By Google");
    }

    const user = await this._userRepo.findOne({ filter: { email: googleUser.email } });

    if (user) {
      if (user.provider !== ProviderEnum.GOOGLE) {
        throw new ConflictException("This email is registered with another login provider.");
      }

      const userCredentials = await this._tokenService.getNewLoginCredentials(user);
      return res.status(200).json({ message: "Logged in successfully", data: { userCredentials } });
    }

    const newUser: UserDocument = await this._userRepo.create({
      firstName: googleUser.given_name ?? "",
      lastName: googleUser.family_name ?? "",
      email: googleUser.email,
      profilePicture: googleUser.picture ?? null,
      provider: ProviderEnum.GOOGLE,
      confirmedAt: new Date(),
    });

    const userCredentials = await this._tokenService.getNewLoginCredentials(newUser);
    return res.status(201).json({ message: "Account created successfully", data: { userCredentials } });
  };
  forgotPassword = async (req: Request, res: Response): Promise<Response> => {
    const { email }: ForgotPasswordDto = req.body;
    const user = await this._userRepo.findOne({ filter: { email } });

    if (!user) {
      throw new ConflictException("User Not Found");
    }

    const otp = await generateOTP();
    await this._userRepo.updateOne({
      filter: { email },
      update: {
        $set: { resetPasswordOTP: await generateHash(otp) },
      },
    });

    try {
      emailEventEmitter.emit("ForgotPassword", {
        to: user.email,
        firstName: user.firstName,
        otp,
      });
    } catch (error) {
      console.error("[auth] forgot password email dispatch failed:", error);
    }

    return res.status(200).json({ message: "Password reset OTP sent successfully" });
  };
  resetPassword = async (req: Request, res: Response): Promise<Response> => {
    const { email, otp, newPassword }: ResetPasswordDto = req.body;
    const user = await this._userRepo.findOne({
      filter: { email, resetPasswordOTP: { $exists: true } },
    });

    if (!user) {
      throw new ConflictException("Invalid or expired password reset request");
    }

    const isOTPValid = await compareHash(otp, user.resetPasswordOTP as string);
    if (!isOTPValid) {
      throw new ConflictException("Invalid OTP");
    }

    const hashedPassword = await generateHash(newPassword);
    await this._userRepo.updateOne({
      filter: { email },
      update: {
        $set: { password: hashedPassword },
        $unset: { resetPasswordOTP: 1 },
      },
    });

    return res.status(200).json({ message: "Password reset successfully" });
  };
  resendOtp = async (req: Request, res: Response): Promise<Response> => {
    const { email }: ResendOtpDto = req.body;
    const user = await this._userRepo.findOne({ filter: { email } });

    if (!user) {
      throw new ConflictException("User Not Found");
    }

    if (user.confirmedAt) {
      throw new ConflictException("Email already confirmed");
    }

    const otp = await generateOTP();
    await this._userRepo.updateOne({
      filter: { email },
      update: {
        $set: { confirmEmailOTP: await generateHash(otp) },
      },
    });

    try {
      emailEventEmitter.emit("ConfirmEmail", {
        to: user.email,
        firstName: user.firstName,
        otp,
      });
    } catch (error) {
      console.error("[auth] resend OTP email dispatch failed:", error);
    }

    return res.status(200).json({ message: "OTP resent successfully" });
  };
  logoutWithRedis = async (req: Request, res: Response): Promise<Response> => {
    const { flag } = req.body as { flag: LogoutTypeEnum };
    const userId = req.decoded?.id;
    const jti = req.decoded?.jti;

    if (!userId) {
      throw new BadRequestException("User is not authenticated");
    }

    if (!jti) {
      throw new BadRequestException("Invalid token payload");
    }

    switch (flag) {
      case LogoutTypeEnum.CURRENTDEVICE:
        await Promise.all([
          revokeToken({
            userId,
            jti,
            ttl: Number(ACCESS_TOKEN_EXPIRES),
            tokenType: TokenTypeEnum.ACCESS,
          }),
          revokeToken({
            userId,
            jti,
            ttl: Number(REFRESH_TOKEN_EXPIRES),
            tokenType: TokenTypeEnum.REFRESH,
          }),
        ]);
        break;
      case LogoutTypeEnum.ALLDEVICES:
        await revokeAllUserTokens({
          userId,
          ttl: Math.max(Number(ACCESS_TOKEN_EXPIRES), Number(REFRESH_TOKEN_EXPIRES)),
        });
        break;
      default:
        throw new BadRequestException("Invalid logout flag");
    }

    return res.status(200).json({
      message: "Logged out successfully",
      data: { flag },
    });
  };
}

export default new AuthenticationService();