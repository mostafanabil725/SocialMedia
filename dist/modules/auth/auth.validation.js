"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.resendOtpSchema = exports.resetPasswordSchema = exports.forgotPasswordSchema = exports.googleLoginSchema = exports.logoutSchema = exports.confirmEmailSchema = exports.signUpSchema = exports.loginSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const auth_enums_1 = require("../../Utils/enums/auth.enums");
exports.loginSchema = {
    body: zod_1.default.object({
        email: zod_1.default.email({ error: "Invalid email address" }),
        password: zod_1.default.string().min(6, { error: "Password must be at least 6 characters long" }),
        FCM: zod_1.default.string().optional(),
    }),
};
exports.signUpSchema = {
    body: exports.loginSchema.body
        .extend({
        firstName: zod_1.default.string().min(1, { error: "First name is required" }),
        lastName: zod_1.default.string().min(1, { error: "Last name is required" }),
        confirmPassword: zod_1.default.string({ error: "Confirm password must be a string" }),
        age: zod_1.default.number().int({ error: "Age must be an integer" }).optional(),
        gender: zod_1.default.nativeEnum(auth_enums_1.GenderEnum, { error: "Invalid gender" }).optional(),
        phone: zod_1.default.string().optional(),
    })
        .superRefine((data, ctx) => {
        if (data.password !== data.confirmPassword) {
            ctx.addIssue({
                code: "custom",
                path: ["confirmPassword"],
                message: "Passwords do not match",
            });
        }
    }),
};
exports.confirmEmailSchema = {
    body: zod_1.default.object({
        email: zod_1.default.email({ error: "Invalid email address" }),
        otp: zod_1.default.string().length(6, { error: "OTP must be 6 digits long" }),
    }),
};
exports.logoutSchema = {
    body: zod_1.default.object({
        flag: zod_1.default.nativeEnum(auth_enums_1.LogoutTypeEnum),
    }),
};
exports.googleLoginSchema = {
    body: zod_1.default.object({
        idToken: zod_1.default.string().min(1, { error: "Google idToken is required" }),
    }),
};
exports.forgotPasswordSchema = {
    body: zod_1.default.object({
        email: zod_1.default.email({ error: "Invalid email address" }),
    }),
};
exports.resetPasswordSchema = {
    body: zod_1.default.object({
        email: zod_1.default.email({ error: "Invalid email address" }),
        otp: zod_1.default.string().length(6, { error: "OTP must be 6 digits long" }),
        newPassword: zod_1.default.string().min(6, { error: "Password must be at least 6 characters long" }),
    }),
};
exports.resendOtpSchema = {
    body: zod_1.default.object({
        email: zod_1.default.email({ error: "Invalid email address" }),
    }),
};
//# sourceMappingURL=auth.validation.js.map