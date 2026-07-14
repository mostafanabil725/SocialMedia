import nodemailer from "nodemailer";
export declare const sendEmail: ({ to, subject, text, html, attachments, cc, bcc, }: {
    to?: string;
    subject?: string;
    text?: string;
    html?: string;
    attachments?: nodemailer.SendMailOptions["attachments"];
    cc?: string;
    bcc?: string;
}) => Promise<void>;
export declare const emailSubjects: {
    readonly confirmEmail: "Please Confirm Your Email";
    readonly resetPassword: "Password Reset Request";
    readonly changeEmail: "Email Change Confirmation";
    readonly welcome: "Welcome To Our Platform";
};
//# sourceMappingURL=send.email.d.ts.map