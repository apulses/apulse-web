import { apiClient, setAuthTokens } from '@/lib/api-client';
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
    const { data } = await apiClient.post<TokenPair>('/auth/register', payload);

    return data;
  },
  async getCurrentUser(): Promise<AuthenticatedUser> {
    const { data } = await apiClient.get<AuthenticatedUser>('/auth/me');

    return data;
  },

  async refresh(): Promise<AccessTokenResponse> {
    const request = (refreshRequest ??= (async () => {
      const { data } =
        await apiClient.post<AccessTokenResponse>('/auth/refresh');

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
    const { data } = await apiClient.post<TokenPair>('/auth/login', payload);
    return data;
  },
};
