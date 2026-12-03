import { LoadingState } from '@/app/components';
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

function RoleGuard({ allowedRoles }: RoleGuardProps) {
  const { user, status } = useAuth();
  const location = useLocation();

  if (status === 'loading') {
    return <LoadingState />;
  }

  if (status !== 'authenticated' || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(user.roleCode)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}

export default RoleGuard;
