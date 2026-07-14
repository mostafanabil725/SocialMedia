import z from "zod";
import { GenderEnum, LogoutTypeEnum } from "../../Utils/enums/auth.enums";
export declare const loginSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        password: z.ZodString;
        FCM: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
export declare const signUpSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        password: z.ZodString;
        FCM: z.ZodOptional<z.ZodString>;
        firstName: z.ZodString;
        lastName: z.ZodString;
        confirmPassword: z.ZodString;
        age: z.ZodOptional<z.ZodNumber>;
        gender: z.ZodOptional<z.ZodEnum<typeof GenderEnum>>;
        phone: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>;
};
export declare const confirmEmailSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        otp: z.ZodString;
    }, z.core.$strip>;
};
export declare const logoutSchema: {
    body: z.ZodObject<{
        flag: z.ZodEnum<typeof LogoutTypeEnum>;
    }, z.core.$strip>;
};
export declare const googleLoginSchema: {
    body: z.ZodObject<{
        idToken: z.ZodString;
    }, z.core.$strip>;
};
export declare const forgotPasswordSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
    }, z.core.$strip>;
};
export declare const resetPasswordSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
        otp: z.ZodString;
        newPassword: z.ZodString;
    }, z.core.$strip>;
};
export declare const resendOtpSchema: {
    body: z.ZodObject<{
        email: z.ZodEmail;
    }, z.core.$strip>;
};
//# sourceMappingURL=auth.validation.d.ts.map