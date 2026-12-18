import "server-only";
import { cookies } from "next/headers";
import { sessionCookieName } from "./session-cookie-name";

export async function clearSessionToken(): Promise<void> {
  (await cookies()).delete(sessionCookieName);
}
