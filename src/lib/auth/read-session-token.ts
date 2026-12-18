import "server-only";
import { cookies } from "next/headers";
import { sessionCookieName } from "./session-cookie-name";

export async function readSessionToken(): Promise<string | undefined> {
  return (await cookies()).get(sessionCookieName)?.value;
}
