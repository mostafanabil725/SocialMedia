import { getMessaging } from "firebase-admin/messaging";
import { firebaseApp } from "./notifications.config";

export class NotificationsService {
async sendNotification({
    token,
    data,
  }: {
    token: string;
    data: {
      title: string;
      body: string;
    };
  }) {
    return await getMessaging(firebaseApp).send({
      token,
      notification: {
        title: data.title,
        body: data.body,
      },
    });
  }
async sendNotifications({
  tokens,
  data,
}: {
  tokens: string[];
  data: {
    title: string;
    body: string;
  };
}) {
  const messages = tokens.map((token) => ({
    token,
    notification: {
      title: data.title,
      body: data.body,
    },
  }));

  return await getMessaging(firebaseApp).sendEach(messages);
  }
}
export const notifications = new NotificationsService();