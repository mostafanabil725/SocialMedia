interface OtpTemplateOptions {
  firstName: string;
  code: string;
  title: string;
  heading: string;
  message: string;
  footerMessage: string;
}

interface EmailTemplateData {
  firstName: string;
  code: string;
}

const otpTemplate = ({
  firstName,
  code,
  title,
  heading,
  message,
  footerMessage,
}: OtpTemplateOptions): string => `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${title}</title>
</head>

<body style="margin:0;padding:0;background:#f4f6f8;font-family:Arial,sans-serif;">

<table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f6f8;padding:20px 0;">
  <tr>
    <td align="center">

      <table width="500" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,.05);">

        <tr>
          <td style="background:linear-gradient(135deg,#4f46e5,#6366f1);padding:30px;text-align:center;">
            <h1 style="margin:0;color:#fff;font-size:24px;">${heading}</h1>
          </td>
        </tr>

        <tr>
          <td style="padding:30px;">

            <h2 style="margin:0 0 10px;color:#333;">
              Hi ${firstName},
            </h2>

            <p style="margin:0 0 20px;color:#555;font-size:15px;line-height:1.6;">
              ${message}
            </p>

            <div style="text-align:center;margin:30px 0;">
              <span style="
                display:inline-block;
                background:#f1f5f9;
                padding:15px 30px;
                font-size:26px;
                letter-spacing:5px;
                font-weight:bold;
                color:#111827;
                border-radius:8px;
              ">
                ${code}
              </span>
            </div>

            <p style="margin:0;color:#555;font-size:14px;">
              ${footerMessage}
            </p>

          </td>
        </tr>

        <tr>
          <td style="background:#f9fafb;padding:20px;text-align:center;font-size:12px;color:#999;">
            © ${new Date().getFullYear()} Your Company. All rights reserved.
          </td>
        </tr>

      </table>

    </td>
  </tr>
</table>

</body>
</html>
`;

export const confirmEmailTemplate = ({
  firstName,
  code,
}: EmailTemplateData): string =>
  otpTemplate({
    firstName,
    code,
    title: "Confirm Your Email",
    heading: "Verify Your Email",
    message:
      "Thanks for signing up! Please use the verification code below to confirm your email address.",
    footerMessage:
      "This code will expire soon. If you didn't request this email, you can safely ignore it.",
  });

export const forgotPasswordTemplate = ({
  firstName,
  code,
}: EmailTemplateData): string =>
  otpTemplate({
    firstName,
    code,
    title: "Reset Your Password",
    heading: "Reset Your Password",
    message:
      "We received a request to reset your password. Use the verification code below to proceed.",
    footerMessage:
      "This code will expire soon. Never share it with anyone.",
  });