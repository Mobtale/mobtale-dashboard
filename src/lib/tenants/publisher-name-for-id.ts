import type { Publisher } from "../api/types/publisher";

// Falls back to the id when the publisher is not in the list.
export function publisherNameForId(publishers: Publisher[], publisherId: string): string {
  return publishers.find((publisher) => publisher.publisherId === publisherId)?.name ?? publisherId;
}
