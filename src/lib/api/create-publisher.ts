import { backendPost } from "./backend-post";
import type { Publisher } from "./types/publisher";
import type { CreatePublisherRequest } from "./types/create-publisher-request";

export function createPublisher(token: string, request: CreatePublisherRequest): Promise<Publisher> {
  return backendPost<Publisher>(`/v1/admin/publishers`, token, request);
}
