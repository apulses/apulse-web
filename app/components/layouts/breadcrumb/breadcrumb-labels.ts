import { ROUTE_PATHS } from '@/router/route-paths';

export const BREADCRUMB_LABELS: Record<string, string> = {
  [ROUTE_PATHS.dashboard]: 'Dashboard',
  [ROUTE_PATHS.settings.profile.root]: 'My Profile',
  [ROUTE_PATHS.settings.profile.edit]: 'Edit Profile',
  [ROUTE_PATHS.settings.root]: 'Settings',
  [ROUTE_PATHS.auth.login]: 'Login',
  [ROUTE_PATHS.auth.register]: 'Register',
};
