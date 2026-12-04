'use client';

import type { AuthenticatedUser } from '@/types';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { authService } from '@/services/auth.service';
import { getAccessToken, setAuthTokens } from '@/lib/api-client';
import { isInvalidSessionError } from '@/lib/api-errors';
import { createUnavailableSessionState } from '@/lib/auth-session';

export type SessionResolver = () => Promise<AuthenticatedUser | null>;

type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated' | 'error';

interface AuthState {
  status: AuthStatus;
  user: AuthenticatedUser | null;
  error: Error | null;
}

interface AuthContextValue extends AuthState {
  signIn: (user: AuthenticatedUser) => void;
  setUser: (user: AuthenticatedUser) => void;
  signOut: () => void;
  retrySessionCheck: () => void;
}

interface AuthProviderProps {
  children: ReactNode;
  resolveSession?: SessionResolver;
}

const resolveStoredSession: SessionResolver = async () => {
  if (!getAccessToken()) {
    try {
      await authService.refresh({ suppressGlobalErrorAlert: true });
    } catch (error) {
      if (isInvalidSessionError(error)) {
        setAuthTokens(null);
        return null;
      }

      throw error;
    }
  }

  try {
    return await authService.getCurrentUser({
      suppressGlobalErrorAlert: true,
    });
  } catch (error) {
    if (isInvalidSessionError(error)) {
      setAuthTokens(null);
      return null;
    }

    throw error;
  }
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({
  children,
  resolveSession = resolveStoredSession,
}: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    status: 'loading',
    user: null,
    error: null,
  });

  // requestId prevents stale responses from a previous check overwriting a newer one.
  const requestId = useRef(0);

  const checkSession = useCallback(
    (request: number) => {
      void Promise.resolve()
        .then(resolveSession)
        .then(
          (user) => {
            if (request === requestId.current) {
              setState({
                status: user ? 'authenticated' : 'unauthenticated',
                user,
                error: null,
              });
            }
          },
          (error: unknown) => {
            if (request === requestId.current) {
              setState((previousState) =>
                createUnavailableSessionState(previousState.user, error),
              );
            }
          },
        );
    },
    [resolveSession],
  );

  const retrySessionCheck = useCallback(() => {
    const request = ++requestId.current;

    setState((previousState) => ({
      ...previousState,
      status: 'loading',
      error: null,
    }));

    checkSession(request);
  }, [checkSession]);

  const signIn = useCallback((user: AuthenticatedUser) => {
    requestId.current += 1;

    setState({
      status: 'authenticated',
      user,
      error: null,
    });
  }, []);

  const setUser = useCallback((user: AuthenticatedUser) => {
    requestId.current += 1;

    setState((previousState) => ({
      ...previousState,
      status: 'authenticated',
      user,
      error: null,
    }));
  }, []);

  const signOut = useCallback(() => {
    requestId.current += 1;
    setAuthTokens(null);

    setState({
      status: 'unauthenticated',
      user: null,
      error: null,
    });
  }, []);

  useEffect(() => {
    const handleSessionExpired = () => signOut();

    window.addEventListener('apulse:session-expired', handleSessionExpired);

    return () => {
      window.removeEventListener(
        'apulse:session-expired',
        handleSessionExpired,
      );
    };
  }, [signOut]);

  useEffect(() => {
    const request = ++requestId.current;
    checkSession(request);

    // Cancel any in-flight request on unmount.
    return () => {
      requestId.current += 1;
    };
  }, [checkSession]);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        signIn,
        setUser,
        signOut,
        retrySessionCheck,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}
