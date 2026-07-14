"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TokenService = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_enums_1 = require("../enums/auth.enums");
const config_service_1 = require("../../config/config.service");
const uuid_1 = require("uuid");
const error_response_1 = require("../response/error.response");
const user_repo_1 = require("../../DB/repositories/user.repo");
const user_model_1 = __importDefault(require("../../DB/models/user.model"));
const redis_service_1 = require("../../DB/redis.service");
class TokenService {
    _userRepo = new user_repo_1.UserRepository(user_model_1.default);
    constructor() { }
    sign = async (payload, secret, options) => {
        return jsonwebtoken_1.default.sign(payload, secret, options);
    };
    verify = async (token, secret) => {
        return jsonwebtoken_1.default.verify(token, secret);
    };
    getSignature = ({ signatureLevel = auth_enums_1.SignatureEnum.USER }) => {
        let signature = {
            accessSignature: "",
            refreshSignature: "",
        };
        switch (signatureLevel) {
            case auth_enums_1.SignatureEnum.USER:
                signature.accessSignature = config_service_1.USER_ACCESS_SECRET_KEY;
                signature.refreshSignature = config_service_1.USER_REFRESH_SECRET_KEY;
                break;
            case auth_enums_1.SignatureEnum.ADMIN:
                signature.accessSignature = config_service_1.ADMIN_ACCESS_SECRET_KEY;
                signature.refreshSignature = config_service_1.ADMIN_REFRESH_SECRET_KEY;
                break;
        }
        return signature;
    };
    getNewLoginCredentials = async (user) => {
        const signatureLevel = user.role === "ADMIN" ? auth_enums_1.SignatureEnum.ADMIN : auth_enums_1.SignatureEnum.USER;
        const { accessSignature, refreshSignature } = this.getSignature({
            signatureLevel,
        });
        const jwtId = (0, uuid_1.v4)();
        const payload = {
            jti: jwtId,
            id: user.id,
        };
        const accessToken = await this.sign(payload, accessSignature, {
            expiresIn: Number(config_service_1.ACCESS_TOKEN_EXPIRES),
        });
        const refreshToken = await this.sign(payload, refreshSignature, {
            expiresIn: Number(config_service_1.REFRESH_TOKEN_EXPIRES),
        });
        return {
            accessToken,
            refreshToken,
        };
    };
    decodedToken = async ({ authorization, tokenType = auth_enums_1.TokenTypeEnum.ACCESS }) => {
        if (!authorization) {
            throw new error_response_1.BadRequestException("Authorization header is missing");
        }
        const [scheme, token] = authorization.split(" ") || [];
        if (!scheme || !token || scheme.toLowerCase() !== "bearer") {
            throw new error_response_1.BadRequestException("Invalid Token Format");
        }
        let decoded = await this.verify(token, config_service_1.USER_ACCESS_SECRET_KEY).catch(() => null);
        let signatureLevel = auth_enums_1.SignatureEnum.USER;
        if (!decoded) {
            decoded = await this.verify(token, config_service_1.ADMIN_ACCESS_SECRET_KEY).catch(() => null);
            signatureLevel = auth_enums_1.SignatureEnum.ADMIN;
        }
        if (!decoded) {
            throw new error_response_1.BadRequestException("Invalid or expired token");
        }
        if (tokenType === auth_enums_1.TokenTypeEnum.REFRESH) {
            const signature = this.getSignature({ signatureLevel });
            decoded = await this.verify(token, signature.refreshSignature);
        }
        const isRevoked = await (0, redis_service_1.isTokenRevoked)({
            userId: decoded.id,
            jti: decoded.jti,
            tokenType,
        });
        if (isRevoked) {
            throw new error_response_1.BadRequestException("Token has been revoked");
        }
        const user = await this._userRepo.findById({ id: decoded.id });
        if (!user) {
            throw new error_response_1.BadRequestException("User not registered");
        }
        return {
            user,
            decoded
        };
    };
}
exports.TokenService = TokenService;
//# sourceMappingURL=token.js.map