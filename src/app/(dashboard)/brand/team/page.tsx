import { TeamView } from "@/components/team-view";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";

export default function TeamPage({ searchParams }: { searchParams: Promise<ActionSearchParams> }) {
  return <TeamView searchParams={searchParams} />;
}
