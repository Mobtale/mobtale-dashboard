import type { VideoRendition } from "../api/types/video-rendition";
import { parseWholeNumber } from "../format/parse-whole-number";
import { isHttpsUrl } from "./is-https-url";
import { renditionsMax } from "./rendition-limits";

// Pairs height and URL rows; a fully blank row is skipped. Undefined if any row is half filled or invalid.
export function readRenditions(heights: string[], urls: string[]): VideoRendition[] | undefined {
  const renditions: VideoRendition[] = [];
  for (let i = 0; i < Math.max(heights.length, urls.length); i++) {
    const heightText = (heights[i] ?? "").trim();
    const url = (urls[i] ?? "").trim();
    if (heightText === "" && url === "") continue;
    const heightPx = parseWholeNumber(heightText);
    if (heightPx === undefined || !isHttpsUrl(url)) return undefined;
    renditions.push({ heightPx, url });
  }
  const distinctHeights = new Set(renditions.map((rendition) => rendition.heightPx)).size === renditions.length;
  return renditions.length > 0 && renditions.length <= renditionsMax && distinctHeights ? renditions : undefined;
}
