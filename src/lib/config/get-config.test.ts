import { expect, it } from "vitest";
import { getConfig } from "./get-config";

it("uses defaults when nothing is set", () => {
  expect(getConfig({})).toEqual({
    apiBaseUrl: "http://localhost:8080",
    requestTimeoutMs: 10000,
    sessionMaxAgeSeconds: 28800,
    secureCookies: false,
  });
});

it("reads the environment, trims trailing slashes and ignores bad numbers", () => {
  const config = getConfig({
    MOBTALE_API_BASE_URL: "https://api.dev.mobtale.com/",
    MOBTALE_API_TIMEOUT_MS: "abc",
    NODE_ENV: "production",
  });
  expect(config.apiBaseUrl).toBe("https://api.dev.mobtale.com");
  expect(config.requestTimeoutMs).toBe(10000);
  expect(config.secureCookies).toBe(true);
});
