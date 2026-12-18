import { backendPost } from "./backend-post";
import type { AdminBrand } from "./types/admin-brand";
import type { CreateBrandRequest } from "./types/create-brand-request";

export function createBrand(token: string, request: CreateBrandRequest): Promise<AdminBrand> {
  return backendPost<AdminBrand>(`/v1/admin/brands`, token, request);
}
