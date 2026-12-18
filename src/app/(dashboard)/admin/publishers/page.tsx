import Link from "next/link";
import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { CreatePublisherForm } from "@/components/create-publisher-form";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { listPublishers } from "@/lib/api/list-publishers";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { formatDateTime } from "@/lib/format/format-date-time";

export default async function AdminPublishersPage({
  searchParams,
}: {
  searchParams: Promise<ActionSearchParams & { after?: string }>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/publishers");
  const params = await searchParams;
  const page = await listPublishers(token, params.after);

  return (
    <>
      <h1>Publishers</h1>
      <ActionNoticeBanner notice={readActionNotice(params)} />
      <CreatePublisherForm />
      {page.items.length === 0 ? (
        <p className="label">No publishers yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Id</th>
              <th>Added</th>
            </tr>
          </thead>
          <tbody>
            {page.items.map((publisher) => (
              <tr key={publisher.publisherId}>
                <td>
                  <Link href={`/admin/publishers/${encodeURIComponent(publisher.publisherId)}`}>{publisher.name}</Link>
                </td>
                <td>
                  <code>{publisher.publisherId}</code>
                </td>
                <td>{formatDateTime(publisher.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {page.nextAfter && (
        <p>
          <Link href={`/admin/publishers?after=${encodeURIComponent(page.nextAfter)}`}>Next page</Link>
        </p>
      )}
    </>
  );
}
