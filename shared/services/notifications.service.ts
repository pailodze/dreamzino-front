import { baseFetch } from '@/shared/api/base/base-fetch';
import { INotification } from '@/shared/types/interfaces/notification.interface';

class NotificationsService {
  public async getNotifications({
    page = 0,
    size = 20,
    viewed,
  }: { viewed?: string, page?: number; size?:number }) {
    let query = `?page=${page}&size=${size}`;
    if (viewed) {
      query += `&viewed=${viewed}`;
    }

   return await baseFetch<INotification[]>(`user/notifications${query}`);
  }

  public async markNotificationAsRead(notificationId: number) {
    return await baseFetch<void>(`user/notifications/${notificationId}/viewed`, {
      method: 'POST',
    })
  }

  public async markAllNotificationAsRead() {
    return await baseFetch<void>('user/notifications/view-all', {
      method: 'POST',
    })
  }
}

export const notificationsService = new NotificationsService();
