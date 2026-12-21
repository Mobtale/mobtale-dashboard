import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { listTeam } from "@/lib/api/list-team";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { teamRoleHints, teamRoleLabels } from "@/lib/team/team-role-labels";
import { ActionNoticeBanner } from "./action-notice-banner";
import { InviteTeammateForm } from "./invite-teammate-form";
import { PageHead } from "./page-head";
import { TeamTable } from "./team-table";

// The same page for brands and publishers: everyone on the account, and for
// owners the ways to invite, change roles and turn people off.
export async function TeamView({ searchParams }: { searchParams: Promise<ActionSearchParams> }) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, `${roleBasePath(actor.role)}/team`);
  const team = await listTeam(token);
  const owner = actor.teamRole === "owner";
  return (
    <>
      <PageHead
        title="Team"
        description={`Everyone who can sign in to ${actor.role === "brand" ? "this brand" : "this publisher"}. ${Object.entries(
          teamRoleLabels,
        )
          .map(([role, label]) => `${label}: ${teamRoleHints[role as keyof typeof teamRoleHints].toLowerCase()}.`)
          .join(" ")}`}
      />
      <ActionNoticeBanner notice={readActionNotice(await searchParams)} />
      <TeamTable users={team.items} meId={actor.id} owner={owner} />
      {owner ? (
        <div className="forms">
          <InviteTeammateForm />
        </div>
      ) : (
        <p className="label">Only an owner can invite people or change roles.</p>
      )}
    </>
  );
}
