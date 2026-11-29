import { apiClient } from '@/lib/api-client';
import type { AuthenticatedUser } from '@/types';

export interface UpdateProfilePayload {
  firstName?: string;
  lastName?: string;
  phone?: string | null;
  avatar?: string | null;
  currentPassword?: string;
  newPassword?: string;
}

export const userService = {
  async updateProfile(
    payload: UpdateProfilePayload,
  ): Promise<AuthenticatedUser> {
    const { data } = await apiClient.patch<AuthenticatedUser>(
      '/users/me',
      payload,
    );

    return data;
  },
};
