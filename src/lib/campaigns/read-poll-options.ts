import { pollOptionMaxLength, pollOptionsMax, pollOptionsMin } from "./poll-limits";

// One option per line; blank lines are ignored. Undefined unless 2 to 6 distinct labels of 1 to 80 characters.
export function readPollOptions(text: string): string[] | undefined {
  const options = text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  if (options.length < pollOptionsMin || options.length > pollOptionsMax) return undefined;
  if (options.some((option) => option.length > pollOptionMaxLength)) return undefined;
  return new Set(options).size === options.length ? options : undefined;
}
