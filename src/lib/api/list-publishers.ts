import { backendGet } from "./backend-get";
import type { PublisherPage } from "./types/publisher-page";

export function listPublishers(token: string, after?: string): Promise<PublisherPage> {
  const query = after ? `?after=${encodeURIComponent(after)}` : "";
  return backendGet<PublisherPage>(`/v1/admin/publishers${query}`, token);
}
