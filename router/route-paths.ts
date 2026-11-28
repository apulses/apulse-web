/**
 * Breadcrumb label configuration.
 *
 * RULE: Whenever a new route is added to routes ,
 * its corresponding breadcrumb label MUST also be added to app/components/layouts/breadcrumb/breadcrumb-labels.ts.
 *
 * - Use ROUTE_PATHS constants as keys.
 * - Use human-readable labels.
 * - Register full paths for nested routes.
 * - For dynamic routes, resolve meaningful entity labels instead of displaying IDs.
 * - Add labels for authentication routes as well, even if breadcrumbs are hidden on those pages.
 */

const AUTH_ROUTES = {
  login: '/login',
  register: '/register',
};

export const ROUTE_PATHS = {
  dashboard: '/',
  profile: '/profile',
  settings: '/settings',
  auth: AUTH_ROUTES,
} as const;
