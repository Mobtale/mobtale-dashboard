import { ApiError } from "./api-error";

// A name only labels a page, so a missing item, or an API without the lookup
// route yet, leaves the label to fall back on the id instead of failing the page.
export async function nameOrNothing(load: Promise<{ name: string }>): Promise<string | undefined> {
  try {
    return (await load).name;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return undefined;
    throw error;
  }
}
