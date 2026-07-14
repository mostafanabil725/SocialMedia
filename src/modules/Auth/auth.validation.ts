import z from "zod";
import { GenderEnum, LogoutTypeEnum } from "../../Utils/enums/auth.enums";

export const loginSchema = {
  body: z.object({
    email: z.email({ error: "Invalid email address" }),
    password: z.string().min(6, { error: "Password must be at least 6 characters long" }),
    FCM: z.string().optional(),
  }),
};

export const signUpSchema = {
  body: loginSchema.body
    .extend({
      firstName: z.string().min(1, { error: "First name is required" }),
      lastName: z.string().min(1, { error: "Last name is required" }),
      confirmPassword: z.string({ error: "Confirm password must be a string" }),
      age: z.number().int({ error: "Age must be an integer" }).optional(),
      gender: z.nativeEnum(GenderEnum, { error: "Invalid gender" }).optional(),
      phone: z.string().optional(),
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
export const confirmEmailSchema = {
  body: z.object({
    email: z.email({ error: "Invalid email address" }),
    otp: z.string().length(6, { error: "OTP must be 6 digits long" }),
  }),
};
export const logoutSchema = {
  body: z.object({
    flag: z.nativeEnum(LogoutTypeEnum),
  }),
};
export const googleLoginSchema = {
  body: z.object({
    idToken: z.string().min(1, { error: "Google idToken is required" }),
  }),
};
export const forgotPasswordSchema = {
  body: z.object({
    email: z.email({ error: "Invalid email address" }),
  }),
};
export const resetPasswordSchema = {
  body: z.object({
    email: z.email({ error: "Invalid email address" }),
    otp: z.string().length(6, { error: "OTP must be 6 digits long" }),
    newPassword: z.string().min(6, { error: "Password must be at least 6 characters long" }),
  }),
};
export const resendOtpSchema = {
  body: z.object({
    email: z.email({ error: "Invalid email address" }),
  }),
};
