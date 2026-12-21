// Where a placement's pause or resume form goes back to: the placements tab,
// or the app's own page. Anything else in the form is ignored.
export function placementReturnPath(appId: string, from: FormDataEntryValue | null): string {
  return from === "placements" ? "/publisher/apps?tab=placements" : `/publisher/apps/${appId}`;
}
