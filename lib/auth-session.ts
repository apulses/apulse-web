export interface UnavailableSessionState<TUser> {
  status: 'error';
  user: TUser | null;
  error: Error;
}

export function createUnavailableSessionState<TUser>(
  previousUser: TUser | null,
  error: unknown,
): UnavailableSessionState<TUser> {
  return {
    status: 'error',
    user: previousUser,
    error: error instanceof Error ? error : new Error('Session check failed'),
  };
}
