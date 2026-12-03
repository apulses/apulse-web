import { LoadingState } from '@/app/components';
import { useAuth } from '@/context/AuthContext';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { ROUTE_PATHS } from '../route-paths';

// ---------------------------------------------------------------------------
// AuthGuard – protects routes that require an authenticated user.
// Shows a loading screen while session initialisation is running.
// Redirects unauthenticated users to /login, preserving the full location
// (pathname + search + hash) so they can be sent back after sign-in.
// ---------------------------------------------------------------------------
export function AuthGuard() {
  const { status, error, retrySessionCheck } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return <LoadingState />;
  }

  if (status === 'error') {
    return (
      <main role="alert">
        <p>Unable to check your sign-in status: {error?.message}</p>
        <button type="button" onClick={retrySessionCheck}>
          Retry
        </button>
      </main>
    );
  }

  if (status === 'unauthenticated') {
    return (
      <Navigate
        to={ROUTE_PATHS.auth.login}
        state={{ from: location }}
        replace
      />
    );
  }

  return <Outlet />;
}
