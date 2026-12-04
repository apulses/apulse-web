import { AuthUnavailableState, LoadingState } from '@/app/components';
import { useAuth } from '@/context/AuthContext';
import { RoleCode } from '@/types';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

/**
 * Protects routes based on the authenticated user's role.
 *
 * Usage:
 * Wrap one or more routes with RoleGuard and provide the allowed role codes.
 * Users whose roles are not included will be redirected to /unauthorized.
 *
 * Example:
 * <Route element={<RoleGuard allowedRoles={[RoleCode.ADMIN, RoleCode.SUPER_ADMIN]} />}>
 *   <Route path="/admin" element={<AdminDashboard />} />
 * </Route>
 *
 * Supports multiple roles and nested routes through <Outlet />.
 */
interface RoleGuardProps {
  allowedRoles: RoleCode[];
}

export function RoleGuard({ allowedRoles }: RoleGuardProps) {
  const { user, status, retrySessionCheck } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return <LoadingState />;
  }

  if (status === 'error') {
    return <AuthUnavailableState onRetry={retrySessionCheck} />;
  }

  if (status === 'unauthenticated' || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(user.roleCode)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
