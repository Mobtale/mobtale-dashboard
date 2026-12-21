import Link from "next/link";
import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { CreateDashboardUserForm } from "@/components/create-dashboard-user-form";
import { DashboardUsersTable } from "@/components/dashboard-users-table";
import { InviteDashboardUserForm } from "@/components/invite-dashboard-user-form";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { listAllBrands } from "@/lib/api/list-all-brands";
import { listAllPublishers } from "@/lib/api/list-all-publishers";
import { listDashboardUsers } from "@/lib/api/list-dashboard-users";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<ActionSearchParams & { after?: string }>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/users");
  const params = await searchParams;
  const [page, brands, publishers] = await Promise.all([
    listDashboardUsers(token, params.after),
    listAllBrands(token),
    listAllPublishers(token),
  ]);

  return (
    <>
      <h1>Dashboard users</h1>
      <ActionNoticeBanner notice={readActionNotice(params)} />
      <div className="forms">
        <InviteDashboardUserForm brands={brands} publishers={publishers} />
        <CreateDashboardUserForm brands={brands} publishers={publishers} />
      </div>
      <DashboardUsersTable users={page.items} brands={brands} publishers={publishers} />
      {page.nextAfter && (
        <p>
          <Link href={`/admin/users?after=${encodeURIComponent(page.nextAfter)}`}>Next page</Link>
        </p>
      )}
    </>
  );
}
