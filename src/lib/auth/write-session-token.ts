import "server-only";
import { cookies } from "next/headers";
import { getConfig } from "../config/get-config";
import { sessionCookieName } from "./session-cookie-name";

export async function writeSessionToken(token: string): Promise<void> {
  const config = getConfig();
  (await cookies()).set(sessionCookieName, token, {
    httpOnly: true,
    secure: config.secureCookies,
    sameSite: "strict",
    path: "/",
    maxAge: config.sessionMaxAgeSeconds,
  });
}
