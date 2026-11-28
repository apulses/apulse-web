import axios from 'axios';
import type { TokenPair } from '@/types/auth.type';

const ACCESS_TOKEN_KEY = 'apulse-access-token';
const REFRESH_TOKEN_KEY = 'apulse-refresh-token';
const LEGACY_LOCAL_STORAGE_KEYS = [ACCESS_TOKEN_KEY, REFRESH_TOKEN_KEY];

export const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

let accessToken: string | null = null;
let refreshRequest: Promise<Pick<TokenPair, 'accessToken'>> | null = null;
let legacyStorageCleared = false;

function clearLegacyLocalStorageTokens() {
  if (typeof window === 'undefined') {
    return;
  }

  if (!legacyStorageCleared) {
    LEGACY_LOCAL_STORAGE_KEYS.forEach((key) =>
      window.localStorage.removeItem(key),
    );
    legacyStorageCleared = true;
  }
}

export function getAccessToken(): string | null {
  if (accessToken) {
    return accessToken;
  }

  if (typeof window === 'undefined') {
    return null;
  }

  clearLegacyLocalStorageTokens();
  accessToken = window.sessionStorage.getItem(ACCESS_TOKEN_KEY);
  return accessToken;
}

export function setAuthTokens(
  tokens: Pick<TokenPair, 'accessToken'> | null,
): void {
  accessToken = tokens?.accessToken ?? null;

  if (typeof window === 'undefined') {
    return;
  }

  clearLegacyLocalStorageTokens();

  if (tokens) {
    window.sessionStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
    window.sessionStorage.removeItem(REFRESH_TOKEN_KEY);
    return;
  }

  window.sessionStorage.removeItem(ACCESS_TOKEN_KEY);
  window.sessionStorage.removeItem(REFRESH_TOKEN_KEY);
}

// Automatically inject token into requests
apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();
  if (token && !config.url?.includes('/auth/refresh')) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    const request = error.config as
      (NonNullable<typeof error.config> & { _retry?: boolean }) | undefined;

    if (
      !request ||
      request._retry ||
      /\/auth\/(login|register|refresh|logout)(?:[/?]|$)/.test(
        request.url ?? '',
      )
    ) {
      return Promise.reject(error);
    }

    request._retry = true;
    try {
      refreshRequest ??= (async () => {
        const { authService } = await import('@/services/auth.service');
        return authService.refresh();
      })();

      const tokens = await refreshRequest;
      request.headers.Authorization = `Bearer ${tokens.accessToken}`;
      return await apiClient(request);
    } catch (refreshError) {
      if (
        axios.isAxiosError(refreshError) &&
        (refreshError.response?.status === 401 ||
          refreshError.response?.status === 403)
      ) {
        setAuthTokens(null);
        dispatchSessionExpired();
      }

      return Promise.reject(refreshError);
    } finally {
      refreshRequest = null;
    }
  },
);

function dispatchSessionExpired() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('apulse:session-expired'));
  }
}
