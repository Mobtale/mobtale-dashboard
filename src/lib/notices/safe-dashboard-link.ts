// A notification's link is a dashboard path the backend wrote. Only a path on
// this site is followed, never another site's address.
export function safeDashboardLink(link: string | undefined): string | undefined {
  if (!link || !link.startsWith("/") || link.startsWith("//") || link.includes("\\")) return undefined;
  return link;
}
