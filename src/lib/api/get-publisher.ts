import { backendGet } from "./backend-get";
import type { Publisher } from "./types/publisher";

export function getPublisher(token: string, publisherId: string): Promise<Publisher> {
  return backendGet<Publisher>(`/v1/admin/publishers/${encodeURIComponent(publisherId)}`, token);
}
