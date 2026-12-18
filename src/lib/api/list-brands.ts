import { backendGet } from "./backend-get";
import type { AdminBrandPage } from "./types/admin-brand-page";

export function listBrands(token: string, after?: string): Promise<AdminBrandPage> {
  const query = after ? `?after=${encodeURIComponent(after)}` : "";
  return backendGet<AdminBrandPage>(`/v1/admin/brands${query}`, token);
}
