import { backendGet } from "./backend-get";
import type { AdminBrand } from "./types/admin-brand";

export function getBrand(token: string, brandId: string): Promise<AdminBrand> {
  return backendGet<AdminBrand>(`/v1/admin/brands/${encodeURIComponent(brandId)}`, token);
}
