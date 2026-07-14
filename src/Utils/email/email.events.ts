import EventEmitter from "node:events";
import { confirmEmailTemplate, forgotPasswordTemplate } from "./generate.html";
import { emailSubjects, sendEmail } from "./send.email";

export const emailEventEmitter = new EventEmitter();

emailEventEmitter.on(
  "ConfirmEmail",
  async (data: { to: string; firstName: string; otp: string }) => {
    await sendEmail({
      to: data.to,
      subject: emailSubjects.confirmEmail,
      html: confirmEmailTemplate({ firstName: data.firstName, code: data.otp }),
    }).catch((err) => console.error("Error while sending mail:", err));
  }
);

emailEventEmitter.on(
  "ForgotPassword",
  async (data: { to: string; firstName: string; otp: string }) => {
    await sendEmail({
      to: data.to,
      subject: emailSubjects.resetPassword,
      html: forgotPasswordTemplate({ firstName: data.firstName, code: data.otp }),
    }).catch((err) => console.error("Error while sending mail:", err));
  }
);
