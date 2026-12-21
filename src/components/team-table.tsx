import { disableTeammateFromForm } from "@/app/(dashboard)/actions/disable-teammate-from-form";
import { setTeammateRoleFromForm } from "@/app/(dashboard)/actions/set-teammate-role-from-form";
import type { DashboardUser } from "@/lib/api/types/dashboard-user";
import { formatDateTime } from "@/lib/format/format-date-time";
import { teamMemberStatus } from "@/lib/team/team-member-status";
import { teamRoleLabels } from "@/lib/team/team-role-labels";
import { NewInviteCodeForm } from "./new-invite-code-form";
import { StatusPill } from "./status-pill";

export function TeamTable({ users, meId, owner }: { users: DashboardUser[]; meId: string; owner: boolean }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Signs in with</th>
            <th>Role</th>
            <th>Status</th>
            <th>Added</th>
            {owner ? <th /> : null}
          </tr>
        </thead>
        <tbody>
          {users.map((user) => {
            const status = teamMemberStatus(user);
            const active = !user.disabledAt;
            return (
              <tr key={user.id}>
                <td>
                  <strong>{user.name}</strong>
                  {user.id === meId ? <span className="label"> (you)</span> : null}
                </td>
                <td>{user.email ?? <span className="label">A dashboard token</span>}</td>
                <td>
                  {owner && active ? (
                    <form action={setTeammateRoleFromForm} className="actions">
                      <input type="hidden" name="userId" value={user.id} />
                      <label htmlFor={`role-${user.id}`} className="visually-hidden">
                        Role for {user.name}
                      </label>
                      <select id={`role-${user.id}`} name="teamRole" defaultValue={user.teamRole}>
                        {Object.entries(teamRoleLabels).map(([role, label]) => (
                          <option key={role} value={role}>
                            {label}
                          </option>
                        ))}
                      </select>
                      <button type="submit" className="quiet">
                        Save
                      </button>
                    </form>
                  ) : (
                    teamRoleLabels[user.teamRole]
                  )}
                </td>
                <td>
                  <StatusPill text={status.text} tone={status.tone} />
                </td>
                <td>{formatDateTime(user.createdAt)}</td>
                {owner ? (
                  <td>
                    {active && user.invited ? <NewInviteCodeForm userId={user.id} /> : null}
                    {active && user.id !== meId ? (
                      <form action={disableTeammateFromForm} className="actions">
                        <input type="hidden" name="userId" value={user.id} />
                        <label className="confirm">
                          <input type="checkbox" name="confirmed" required />
                          They're signed out at once
                        </label>
                        <button type="submit" className="danger-button">
                          Disable
                        </button>
                      </form>
                    ) : null}
                  </td>
                ) : null}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
