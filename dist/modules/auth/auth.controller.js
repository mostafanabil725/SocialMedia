"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const auth_service_1 = __importDefault(require("./auth.service"));
const authValidation = __importStar(require("./auth.validation"));
const validation_middleware_1 = __importDefault(require("../../middlewares/validation.middleware"));
const authentication_middleware_1 = require("../../middlewares/authentication.middleware");
const auth_enums_1 = require("../../Utils/enums/auth.enums");
const authRouter = (0, express_1.Router)();
exports.authRouter = authRouter;
authRouter.post('/signup', (0, validation_middleware_1.default)(authValidation.signUpSchema), auth_service_1.default.signUp);
authRouter.post('/login', (0, validation_middleware_1.default)(authValidation.loginSchema), auth_service_1.default.login);
authRouter.patch('/confirm-email', (0, validation_middleware_1.default)(authValidation.confirmEmailSchema), auth_service_1.default.confirmEmail);
authRouter.post('/google-login', (0, validation_middleware_1.default)(authValidation.googleLoginSchema), auth_service_1.default.loginWithGoogle);
authRouter.post('/forgot-password', (0, validation_middleware_1.default)(authValidation.forgotPasswordSchema), auth_service_1.default.forgotPassword);
authRouter.post('/reset-password', (0, validation_middleware_1.default)(authValidation.resetPasswordSchema), auth_service_1.default.resetPassword);
authRouter.post('/resend-otp', (0, validation_middleware_1.default)(authValidation.resendOtpSchema), auth_service_1.default.resendOtp);
authRouter.patch('/logout', (0, validation_middleware_1.default)(authValidation.logoutSchema), (0, authentication_middleware_1.authentication)(auth_enums_1.TokenTypeEnum.ACCESS), auth_service_1.default.logoutWithRedis);
//# sourceMappingURL=auth.controller.js.map