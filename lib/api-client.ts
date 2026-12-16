import axios, { type AxiosRequestConfig } from 'axios';
import type { TokenPair } from '@/types/auth.type';
import {
  API_ERROR_EVENT,
  getApiErrorMessage,
  isInvalidSessionError,
} from '@/lib/api-errors';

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

const API_ERROR_DEBOUNCE_MS = 1_100;
const API_ERROR_COOLDOWN_MS = 2_500;

const pendingApiErrorAlerts = new Map<string, ReturnType<typeof setTimeout>>();
const lastApiErrorAlertAt = new Map<string, number>();

type ApiRequestConfig = AxiosRequestConfig & {
  suppressGlobalErrorAlert?: boolean;
};

export function suppressGlobalApiError<T extends AxiosRequestConfig>(
  config?: T,
): T & { suppressGlobalErrorAlert: true } {
  return { ...config, suppressGlobalErrorAlert: true } as T & {
    suppressGlobalErrorAlert: true;
  };
}

export { getApiErrorMessage };

function notifyApiError(error: unknown, config?: ApiRequestConfig): void {
  if (
    typeof window === 'undefined' ||
    config?.suppressGlobalErrorAlert ||
    axios.isCancel(error)
  ) {
    return;
  }

  const message = getApiErrorMessage(error);
  const now = Date.now();
  const lastAlertAt = lastApiErrorAlertAt.get(message);

  if (
    pendingApiErrorAlerts.has(message) ||
    (lastAlertAt !== undefined && now - lastAlertAt < API_ERROR_COOLDOWN_MS)
  ) {
    return;
  }

  const timeout = setTimeout(() => {
    pendingApiErrorAlerts.delete(message);
    const dispatchedAt = Date.now();
    lastApiErrorAlertAt.set(message, dispatchedAt);
    window.dispatchEvent(
      new CustomEvent(API_ERROR_EVENT, { detail: { message } }),
    );
    setTimeout(() => {
      if (lastApiErrorAlertAt.get(message) === dispatchedAt) {
        lastApiErrorAlertAt.delete(message);
      }
    }, API_ERROR_COOLDOWN_MS);
  }, API_ERROR_DEBOUNCE_MS);

  pendingApiErrorAlerts.set(message, timeout);
}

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
  if (typeof FormData !== 'undefined' && config.data instanceof FormData) {
    config.headers.delete('Content-Type');
  }

  const token = getAccessToken();
  if (token && !config.url?.includes('/auth/refresh')) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) {
      notifyApiError(error);
      return Promise.reject(error);
    }

    const requestConfig = error.config as ApiRequestConfig | undefined;
    if (axios.isCancel(error)) {
      return Promise.reject(error);
    }

    if (error.response?.status !== 401) {
      notifyApiError(error, requestConfig);
      return Promise.reject(error);
    }

    const request = error.config as
      | (NonNullable<typeof error.config> & {
          _retry?: boolean;
          suppressGlobalErrorAlert?: boolean;
        })
      | undefined;

    if (!request) {
      notifyApiError(error);
      return Promise.reject(error);
    }

    if (
      /\/auth\/(login|register|refresh|logout)(?:[/?]|$)/.test(
        request.url ?? '',
      )
    ) {
      notifyApiError(error, request);
      return Promise.reject(error);
    }

    if (request._retry) {
      setAuthTokens(null);
      dispatchSessionExpired();
      notifyApiError(error, request);
      return Promise.reject(error);
    }

    request._retry = true;
    try {
      refreshRequest ??= (async () => {
        const { authService } = await import('@/services/auth.service');
        return authService.refresh({
          suppressGlobalErrorAlert: request.suppressGlobalErrorAlert,
        });
      })();

      let tokens: Pick<TokenPair, 'accessToken'>;
      try {
        tokens = await refreshRequest;
      } catch (refreshError) {
        if (isInvalidSessionError(refreshError)) {
          setAuthTokens(null);
          dispatchSessionExpired();
        }

        Object.assign(error, { refreshError });
        notifyApiError(refreshError, request);
        return Promise.reject(error);
      }

      request.headers.Authorization = `Bearer ${tokens.accessToken}`;
      return await apiClient(request);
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
