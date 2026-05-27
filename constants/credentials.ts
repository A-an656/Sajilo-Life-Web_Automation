/**
 * Prefer CI/local secrets via env; fall back to known UAT defaults for local runs only.
 */
export const adminUsername = (): string =>
  process.env.ADMIN_USERNAME ?? process.env.E2E_ADMIN_USER ?? "admin";

export const adminPassword = (): string =>
  process.env.ADMIN_PASSWORD ?? process.env.E2E_ADMIN_PASSWORD ?? "admin@12345";
