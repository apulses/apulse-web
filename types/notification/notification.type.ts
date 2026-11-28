export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  description: string | null;
  type: string;
  isRead: boolean;
  createdAt: string;
}

export interface NotificationPaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface GetNotificationsResponse {
  data: AppNotification[];
  meta: NotificationPaginationMeta;
}
