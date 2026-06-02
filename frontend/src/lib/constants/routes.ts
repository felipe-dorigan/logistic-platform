export const ROUTES = {
  // ─── Public ──────────────────────────────────────────────────
  AUTH: {
    LOGIN:           '/login',
    REGISTER:        '/register',
    FORGOT_PASSWORD: '/forgot-password',
    RESET_PASSWORD:  '/reset-password',
  },

  // ─── Protected ───────────────────────────────────────────────
  DASHBOARD:  '/dashboard',
  DRIVERS:    '/drivers',
  ASSETS:     '/assets',
  FLEETS:     '/fleets',
  CONTRACTS:  '/contracts',
  ROUTES:     '/routes',
  FREIGHT:    '/freight',
  TRACKING:   '/tracking',
  FINANCIAL:  '/financial',
  AUDIT:      '/audit',
  USERS:      '/users',
  SETTINGS:   '/settings',
} as const;

export const PUBLIC_ROUTES: string[] = [
  ROUTES.AUTH.LOGIN,
  ROUTES.AUTH.REGISTER,
  ROUTES.AUTH.FORGOT_PASSWORD,
  ROUTES.AUTH.RESET_PASSWORD,
];
