import axios from 'axios';

export const API_ERROR_EVENT = 'apulse:api-error';

function getResponseMessage(data: unknown): string | null {
  if (!data || typeof data !== 'object' || !('message' in data)) {
    return null;
  }

  const message = data.message;

  if (typeof message === 'string' && message.trim()) {
    return message.trim();
  }

  if (Array.isArray(message)) {
    const messages = message.filter(
      (item): item is string =>
        typeof item === 'string' && Boolean(item.trim()),
    );

    if (messages.length > 0) {
      return messages.join(', ');
    }
  }

  return null;
}

export function getApiErrorMessage(error: unknown): string {
  if (!axios.isAxiosError(error)) {
    return 'Something went wrong. Please try again.';
  }

  if (!error.response) {
    return 'Unable to connect to the server. Please check your connection.';
  }

  const responseMessage = getResponseMessage(error.response.data);
  if (responseMessage) {
    return responseMessage;
  }

  switch (error.response.status) {
    case 400:
      return 'Invalid request. Please check your information.';
    case 401:
      return 'Your session has expired or could not be authenticated.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return 'The requested resource was not found.';
    case 500:
      return 'Internal server error. Please try again later.';
    case 502:
    case 503:
    case 504:
      return 'The server is temporarily unavailable.';
    default:
      return 'Something went wrong. Please try again.';
  }
}

export function isInvalidSessionError(error: unknown): boolean {
  if (!axios.isAxiosError(error)) {
    return false;
  }

  const refreshError = (error as typeof error & { refreshError?: unknown })
    .refreshError;

  if (refreshError !== undefined) {
    return (
      axios.isAxiosError(refreshError) && refreshError.response?.status === 401
    );
  }

  return error.response?.status === 401;
}
