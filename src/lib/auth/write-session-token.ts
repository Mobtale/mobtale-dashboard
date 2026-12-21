import "server-only";
import { cookies } from "next/headers";
import { getConfig } from "../config/get-config";
import { cookieMaxAge } from "./cookie-max-age";
import { sessionCookieName } from "./session-cookie-name";

// expiresAt is when a backend session ends; a dashboard token has none.
export async function writeSessionToken(token: string, expiresAt?: string): Promise<void> {
  const config = getConfig();
  (await cookies()).set(sessionCookieName, token, {
    httpOnly: true,
    secure: config.secureCookies,
    sameSite: "strict",
    path: "/",
    maxAge: cookieMaxAge(config.sessionMaxAgeSeconds, expiresAt, new Date()),
  });
}
