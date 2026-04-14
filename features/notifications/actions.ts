"use server";

import { notificationsService } from "@/features/notifications/services/notifications";

export const markNotificationAsRead = async (notificationId: number) => {
  await notificationsService.markNotificationAsRead(notificationId);
};

export const markAllNotificationsAsRead = async () => {
  await notificationsService.markAllNotificationAsRead();
};
