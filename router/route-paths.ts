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

const ADMIN_ROUTES = {
  root: '/admin',
  category: {
    root: '/admin/category',
  },
  product: {
    root: '/admin/products',
  },
};

export const ROUTE_PATHS = {
  dashboard: '/',
  settings: {
    root: '/settings',
    profile: {
      root: '/settings/profile',
      edit: '/settings/profile/edit',
    },
  },
  auth: AUTH_ROUTES,
  admin: ADMIN_ROUTES,
  unauthorized: '/unauthorized',
} as const;
