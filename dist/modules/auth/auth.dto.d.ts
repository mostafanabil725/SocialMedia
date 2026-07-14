import z from "zod";
import { confirmEmailSchema, forgotPasswordSchema, googleLoginSchema, loginSchema, logoutSchema, resendOtpSchema, resetPasswordSchema, signUpSchema } from "./auth.validation";
export type SignUpDto = z.infer<typeof signUpSchema.body>;
export type LoginDto = z.infer<typeof loginSchema.body>;
export type ConfirmEmailDto = z.infer<typeof confirmEmailSchema.body>;
export type LogoutDto = z.infer<typeof logoutSchema.body>;
export type GoogleLoginDto = z.infer<typeof googleLoginSchema.body>;
export type ForgotPasswordDto = z.infer<typeof forgotPasswordSchema.body>;
export type ResetPasswordDto = z.infer<typeof resetPasswordSchema.body>;
export type ResendOtpDto = z.infer<typeof resendOtpSchema.body>;
//# sourceMappingURL=auth.dto.d.ts.map