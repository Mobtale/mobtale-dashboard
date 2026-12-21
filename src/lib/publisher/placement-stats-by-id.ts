import type { DeliveryReport } from "../api/types/delivery-report";
import type { EarningsReport } from "../api/types/earnings-report";
import { countBy } from "./count-by";
import type { PlacementStats } from "./placement-stats";

// Request counts added up per placement, with the earnings the backend already
// added up per placement; money is taken as given, never added here.
export function placementStatsById(
  delivery: DeliveryReport | undefined,
  earnings: EarningsReport | undefined,
): Map<string, PlacementStats> {
  const stats = new Map<string, PlacementStats>();
  const grouped = countBy(
    delivery?.rows ?? [],
    (row) => row.placementId,
    (row) => ({ requests: row.requests, filled: row.filled, served: row.served }),
  );
  for (const group of grouped) stats.set(group.key, { ...group.counts, verified: 0 });
  for (const placement of earnings?.placements ?? []) {
    const current = stats.get(placement.placementId) ?? { requests: 0, filled: 0, served: 0, verified: 0 };
    stats.set(placement.placementId, { ...current, verified: placement.verified, earnedPaise: placement.earnedPaise });
  }
  return stats;
}
