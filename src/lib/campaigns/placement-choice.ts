import type { GigType } from "../api/types/gig-type";

export type PlacementChoice = {
  placementId: string;
  label: string;
  gigTypes: GigType[];
};
