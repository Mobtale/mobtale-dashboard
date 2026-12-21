import { backendPost } from "./backend-post";

export function endSession(token: string): Promise<{ signedOut: true }> {
  return backendPost<{ signedOut: true }>("/v1/auth/sign-out", token);
}
