"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailSubjects = exports.sendEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_service_1 = require("../../config/config.service");
const sendEmail = async ({ to = "", subject = "", text = "", html = "", attachments = [], cc = "", bcc = "", }) => {
    const transporter = nodemailer_1.default.createTransport({
        service: "gmail",
        auth: {
            user: config_service_1.USER_EMAIL,
            pass: config_service_1.USER_PASSWORD,
        },
    });
    try {
        const info = await transporter.sendMail({
            from: `"Mostafa Nabil" <${config_service_1.USER_EMAIL}>`,
            to,
            subject,
            text,
            html,
            attachments,
            cc,
            bcc,
        });
        console.log("Message sent: %s", info.messageId);
    }
    catch (err) {
        console.error("Error while sending mail:", err);
    }
};
exports.sendEmail = sendEmail;
exports.emailSubjects = {
    confirmEmail: "Please Confirm Your Email",
    resetPassword: "Password Reset Request",
    changeEmail: "Email Change Confirmation",
    welcome: "Welcome To Our Platform",
};
//# sourceMappingURL=send.email.js.map