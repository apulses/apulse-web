import { apiClient } from '@/lib/api-client';
import { GetNotificationsResponse } from '@/types';

export const notificationService = {
  async getLatestNotifications(): Promise<GetNotificationsResponse> {
    const { data } = await apiClient.get<GetNotificationsResponse>(
      '/notifications',
      {
        params: {
          page: 1,
          limit: 10,
        },
      },
    );

    return data;
  },

  async getUnreadCount(): Promise<number> {
    const { data } = await apiClient.get<number>('/notifications/unread-count');

    return data;
  },
};
