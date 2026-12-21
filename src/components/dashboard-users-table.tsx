import { disableDashboardUserFromForm } from "@/app/(dashboard)/admin/actions/disable-dashboard-user-from-form";
import type { AdminBrand } from "@/lib/api/types/admin-brand";
import type { DashboardUser } from "@/lib/api/types/dashboard-user";
import type { Publisher } from "@/lib/api/types/publisher";
import { formatDateTime } from "@/lib/format/format-date-time";
import { brandNameForId } from "@/lib/tenants/brand-name-for-id";
import { publisherNameForId } from "@/lib/tenants/publisher-name-for-id";
import { dashboardRoleLabels } from "@/lib/users/dashboard-role-labels";

export function DashboardUsersTable({
  users,
  brands,
  publishers,
}: {
  users: DashboardUser[];
  brands: AdminBrand[];
  publishers: Publisher[];
}) {
  if (users.length === 0) return <p className="label">No dashboard users yet.</p>;
  return (
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Role</th>
          <th>Sees</th>
          <th>Signs in with</th>
          <th>Added</th>
          <th>Disabled</th>
          <th />
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <tr key={user.id}>
            <td>{user.name}</td>
            <td>{dashboardRoleLabels[user.role]}</td>
            <td>
              {user.brandId
                ? brandNameForId(brands, user.brandId)
                : user.publisherId
                  ? publisherNameForId(publishers, user.publisherId)
                  : "Everything"}
            </td>
            <td>
              {user.email ? (
                <>
                  {user.email}
                  {user.invited ? <span className="label"> (invited)</span> : null}
                </>
              ) : (
                <code>{user.tokenPrefix}</code>
              )}
            </td>
            <td>{formatDateTime(user.createdAt)}</td>
            <td>{user.disabledAt ? formatDateTime(user.disabledAt) : "No"}</td>
            <td>
              {!user.disabledAt && (
                <form action={disableDashboardUserFromForm} className="actions">
                  <input type="hidden" name="userId" value={user.id} />
                  <label className="confirm">
                    <input type="checkbox" name="confirmed" required />
                    They're signed out at once
                  </label>
                  <button type="submit" className="danger-button">
                    Disable
                  </button>
                </form>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
