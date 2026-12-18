import type { GigType } from "../api/types/gig-type";
import { gigTypes } from "./gig-types";

// Undefined unless at least one known gig type was ticked and nothing else was sent.
export function readGigTypes(values: FormDataEntryValue[]): GigType[] | undefined {
  const picked = gigTypes.filter((gigType) => values.includes(gigType));
  const allKnown = values.every((value) => gigTypes.some((gigType) => gigType === value));
  return picked.length > 0 && allKnown ? picked : undefined;
}
