// "video_poll" reads as "Video poll", "brand_refund" as "Brand refund".
export function labelOf(code: string): string {
  const words = code.replaceAll("_", " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
