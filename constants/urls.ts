/** Admin routes relative to baseURL in playwright.config */
export const ADMIN = {
  login: "/admin/login/?next=/admin/",
  dashboard: "/admin/",
} as const;
