import type { PlacementChoice } from "../campaigns/placement-choice";
import { listAllPublishers } from "./list-all-publishers";
import { listAppPlacements } from "./list-app-placements";
import { listPublisherApps } from "./list-publisher-apps";

// Every placement of every app, labelled "Publisher / App / Placement". Fine at pilot size.
export async function listPlacementChoices(token: string): Promise<PlacementChoice[]> {
  const publishers = await listAllPublishers(token);
  const perPublisher = await Promise.all(
    publishers.map(async (publisher) => {
      const apps = await listPublisherApps(token, publisher.publisherId);
      const perApp = await Promise.all(
        apps.items.map(async (app) => {
          const placements = await listAppPlacements(token, app.appId);
          return placements.items.map((placement) => ({
            placementId: placement.placementId,
            label: `${publisher.name} / ${app.name} / ${placement.name}`,
            gigTypes: placement.gigTypes,
          }));
        }),
      );
      return perApp.flat();
    }),
  );
  return perPublisher.flat();
}
