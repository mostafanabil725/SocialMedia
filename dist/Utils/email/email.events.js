"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailEventEmitter = void 0;
const node_events_1 = __importDefault(require("node:events"));
const generate_html_1 = require("./generate.html");
const send_email_1 = require("./send.email");
exports.emailEventEmitter = new node_events_1.default();
exports.emailEventEmitter.on("ConfirmEmail", async (data) => {
    await (0, send_email_1.sendEmail)({
        to: data.to,
        subject: send_email_1.emailSubjects.confirmEmail,
        html: (0, generate_html_1.confirmEmailTemplate)({ firstName: data.firstName, code: data.otp }),
    }).catch((err) => console.error("Error while sending mail:", err));
});
exports.emailEventEmitter.on("ForgotPassword", async (data) => {
    await (0, send_email_1.sendEmail)({
        to: data.to,
        subject: send_email_1.emailSubjects.resetPassword,
        html: (0, generate_html_1.forgotPasswordTemplate)({ firstName: data.firstName, code: data.otp }),
    }).catch((err) => console.error("Error while sending mail:", err));
});
//# sourceMappingURL=email.events.js.map