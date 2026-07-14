export declare class NotificationsService {
    sendNotification({ token, data, }: {
        token: string;
        data: {
            title: string;
            body: string;
        };
    }): Promise<string>;
    sendNotifications({ tokens, data, }: {
        tokens: string[];
        data: {
            title: string;
            body: string;
        };
    }): Promise<import("firebase-admin/messaging").BatchResponse>;
}
export declare const notifications: NotificationsService;
//# sourceMappingURL=notifications.service.d.ts.map