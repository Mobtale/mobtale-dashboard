import type { Platform } from "../api/types/platform";
import { platforms } from "./platforms";

export function isPlatform(value: unknown): value is Platform {
  return platforms.some((platform) => platform === value);
}
