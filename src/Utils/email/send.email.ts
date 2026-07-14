import nodemailer from "nodemailer";
import { USER_EMAIL, USER_PASSWORD } from "../../config/config.service";

export const sendEmail = async ({
  to = "",
  subject = "",
  text = "",
  html = "",
  attachments = [],
  cc = "",
  bcc = "",
}: {
  to?: string;
  subject?: string;
  text?: string;
  html?: string;
  attachments?: nodemailer.SendMailOptions["attachments"];
  cc?: string;
  bcc?: string;
}): Promise<void> => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: USER_EMAIL,
      pass: USER_PASSWORD,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: `"Mostafa Nabil" <${USER_EMAIL}>`,
      to,
      subject,
      text,
      html,
      attachments,
      cc,
      bcc,
    });

    console.log("Message sent: %s", info.messageId);
  } catch (err) {
    console.error("Error while sending mail:", err);
  }
};

export const emailSubjects = {
  confirmEmail: "Please Confirm Your Email",
  resetPassword: "Password Reset Request",
  changeEmail: "Email Change Confirmation",
  welcome: "Welcome To Our Platform",
} as const;