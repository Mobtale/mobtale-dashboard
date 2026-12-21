import { expect, it } from "vitest";
import type { DashboardUser } from "../api/types/dashboard-user";
import { isTeamRole } from "./is-team-role";
import { teamMemberStatus } from "./team-member-status";

const base: DashboardUser = {
  id: "dsh_1",
  name: "Asha",
  role: "publisher",
  tokenPrefix: "",
  teamRole: "viewer",
  invited: false,
  createdAt: "2026-12-21T08:00:00Z",
};

it.each([
  ["owner", true],
  ["viewer", true],
  ["admin", false],
  [null, false],
])("team role %s → %s", (value, expected) => {
  expect(isTeamRole(value)).toBe(expected);
});

it.each([
  [{ ...base }, "Active"],
  [{ ...base, invited: true }, "Invited"],
  [{ ...base, invited: true, disabledAt: "2026-12-21T09:00:00Z" }, "Disabled"],
])("status of %j is %s", (user, expected) => {
  expect(teamMemberStatus(user).text).toBe(expected);
});
