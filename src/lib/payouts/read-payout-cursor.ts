// Cursors are opaque base64url from the API; anything else on the URL is ignored.
const cursorPattern = /^[A-Za-z0-9_-]{1,256}$/;

export function readPayoutCursor(value: string | string[] | undefined): string | undefined {
  return typeof value === "string" && cursorPattern.test(value) ? value : undefined;
}
