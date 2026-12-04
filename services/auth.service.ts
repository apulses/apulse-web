import {
  apiClient,
  setAuthTokens,
  suppressGlobalApiError,
} from '@/lib/api-client';
import { AuthenticatedUser } from '@/types';
import type {
  LoginPayload,
  RegisterPayload,
  TokenPair,
} from '@/types/auth.type';

type AccessTokenResponse = Pick<TokenPair, 'accessToken'>;

let refreshRequest: Promise<AccessTokenResponse> | null = null;

export const authService = {
  async register(payload: RegisterPayload): Promise<TokenPair> {
    const { data } = await apiClient.post<TokenPair>(
      '/auth/register',
      payload,
      suppressGlobalApiError(),
    );

    return data;
  },
  async getCurrentUser(options?: {
    suppressGlobalErrorAlert?: boolean;
  }): Promise<AuthenticatedUser> {
    const { data } = await apiClient.get<AuthenticatedUser>(
      '/auth/me',
      options?.suppressGlobalErrorAlert ? suppressGlobalApiError() : undefined,
    );

    return data;
  },

  async refresh(options?: {
    suppressGlobalErrorAlert?: boolean;
  }): Promise<AccessTokenResponse> {
    const request = (refreshRequest ??= (async () => {
      const { data } = await apiClient.post<AccessTokenResponse>(
        '/auth/refresh',
        undefined,
        options?.suppressGlobalErrorAlert
          ? suppressGlobalApiError()
          : undefined,
      );

      setAuthTokens(data);
      return data;
    })());

    try {
      return await request;
    } finally {
      if (refreshRequest === request) {
        refreshRequest = null;
      }
    }
  },

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
  },

  async login(payload: LoginPayload): Promise<TokenPair> {
    const { data } = await apiClient.post<TokenPair>(
      '/auth/login',
      payload,
      suppressGlobalApiError(),
    );
    return data;
  },
};
