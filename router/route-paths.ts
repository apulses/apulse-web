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
