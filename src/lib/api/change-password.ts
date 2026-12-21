import { backendPost } from "./backend-post";

export function changePassword(
  token: string,
  currentPassword: string,
  newPassword: string,
): Promise<{ changed: true }> {
  return backendPost<{ changed: true }>("/v1/dashboard/me/password", token, { currentPassword, newPassword });
}
