import { backendGet } from "./backend-get";
import type { BrandChoicePage } from "./types/brand-choice-page";

export function listDashboardBrands(token: string, after?: string): Promise<BrandChoicePage> {
  const query = after ? `?after=${encodeURIComponent(after)}` : "";
  return backendGet<BrandChoicePage>(`/v1/dashboard/brands${query}`, token);
}
