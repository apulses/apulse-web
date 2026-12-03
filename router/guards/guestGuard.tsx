// ---------------------------------------------------------------------------
// GuestGuard – protects guest-only routes (e.g. /login).
// Redirects authenticated users back to the app (or the originally requested
// URL stored in location state).

import { LoadingState } from '@/app/components';
import { useAuth } from '@/context/AuthContext';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

// ---------------------------------------------------------------------------
export function GuestGuard() {
  const { status } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return <LoadingState />;
  }

  if (status === 'authenticated') {
    return <Navigate to={getReturnTo(location.state)} replace />;
  }

  return <Outlet />;
}

// ---------------------------------------------------------------------------
// Return-URL helper – validates the stored location to prevent open redirects.
// Accepts only same-origin paths (must start with "/" but not "//").
// Rejects guest-only routes to avoid authentication loops.
// ---------------------------------------------------------------------------
function getReturnTo(state: unknown): string {
  if (typeof state !== 'object' || state === null || !('from' in state)) {
    return '/';
  }

  const from = state.from;
  if (
    typeof from !== 'object' ||
    from === null ||
    !('pathname' in from) ||
    !('search' in from) ||
    !('hash' in from) ||
    typeof from.pathname !== 'string' ||
    typeof from.search !== 'string' ||
    typeof from.hash !== 'string' ||
    !from.pathname.startsWith('/') ||
    from.pathname.startsWith('//') ||
    from.pathname === '/login' ||
    from.pathname === '/register'
  ) {
    return '/';
  }

  return `${from.pathname}${from.search}${from.hash}`;
}
