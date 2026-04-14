"use server";

import { notificationsService } from "@/shared/services/notifications.service";

export const markNotificationAsRead = async (notificationId: number) => {
  await notificationsService.markNotificationAsRead(notificationId);
};

export const markAllNotificationsAsRead = async () => {
  await notificationsService.markAllNotificationAsRead();
};
