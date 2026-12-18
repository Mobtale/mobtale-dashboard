import type { DashboardConfig } from "./dashboard-config";

const defaultApiBaseUrl = "http://localhost:8080";
const defaultRequestTimeoutMs = 10000;
const defaultSessionMaxAgeSeconds = 8 * 60 * 60;

export function getConfig(env: Record<string, string | undefined> = process.env): DashboardConfig {
  return {
    apiBaseUrl: (env.MOBTALE_API_BASE_URL ?? defaultApiBaseUrl).replace(/\/+$/, ""),
    requestTimeoutMs: positiveNumber(env.MOBTALE_API_TIMEOUT_MS, defaultRequestTimeoutMs),
    sessionMaxAgeSeconds: positiveNumber(env.MOBTALE_SESSION_MAX_AGE_SECONDS, defaultSessionMaxAgeSeconds),
    secureCookies: env.NODE_ENV === "production",
  };
}

function positiveNumber(raw: string | undefined, fallback: number): number {
  const value = Number(raw);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}
