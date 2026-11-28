import { ROUTE_PATHS } from '@/router/route-paths';

export const BREADCRUMB_LABELS: Record<string, string> = {
  [ROUTE_PATHS.dashboard]: 'Dashboard',
  [ROUTE_PATHS.profile]: 'My Profile',
  [ROUTE_PATHS.settings]: 'Settings',
  [ROUTE_PATHS.auth.login]: 'Login',
  [ROUTE_PATHS.auth.register]: 'Register',
};
