import type { AdminPlacement } from "@/lib/api/types/admin-placement";
import { StatusPill } from "./status-pill";

export function PlacementStatePill({ placement }: { placement: AdminPlacement }) {
  return placement.pausedAt ? <StatusPill text="Paused" tone="warn" /> : <StatusPill text="Live" tone="good" />;
}
