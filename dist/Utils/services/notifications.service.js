"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notifications = exports.NotificationsService = void 0;
const messaging_1 = require("firebase-admin/messaging");
const notifications_config_1 = require("./notifications.config");
class NotificationsService {
    async sendNotification({ token, data, }) {
        return await (0, messaging_1.getMessaging)(notifications_config_1.firebaseApp).send({
            token,
            notification: {
                title: data.title,
                body: data.body,
            },
        });
    }
    async sendNotifications({ tokens, data, }) {
        const messages = tokens.map((token) => ({
            token,
            notification: {
                title: data.title,
                body: data.body,
            },
        }));
        return await (0, messaging_1.getMessaging)(notifications_config_1.firebaseApp).sendEach(messages);
    }
}
exports.NotificationsService = NotificationsService;
exports.notifications = new NotificationsService();
//# sourceMappingURL=notifications.service.js.map