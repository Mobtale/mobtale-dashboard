import type { Publisher } from "./types/publisher";
import { listPublishers } from "./list-publishers";

// Follows nextAfter to the last page; the pilot has few publishers.
export async function listAllPublishers(token: string): Promise<Publisher[]> {
  const publishers: Publisher[] = [];
  let after: string | undefined;
  do {
    const page = await listPublishers(token, after);
    publishers.push(...page.items);
    after = page.nextAfter;
  } while (after);
  return publishers;
}
