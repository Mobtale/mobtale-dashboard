import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { acceptInvite } from "./accept-invite";
import { changePassword } from "./change-password";
import { createInvite } from "./create-invite";
import { disableTeammate } from "./disable-teammate";
import { endSession } from "./end-session";
import { inviteTeammate } from "./invite-teammate";
import { listTeam } from "./list-team";
import { reinviteTeammate } from "./reinvite-teammate";
import { setTeammateRole } from "./set-teammate-role";
import { signInWithPassword } from "./sign-in-with-password";

afterEach(() => vi.unstubAllGlobals());

it.each([
  [
    "sign in",
    () => signInWithPassword("a@b.in", "pw"),
    "POST",
    "/v1/auth/sign-in",
    { email: "a@b.in", password: "pw" },
    false,
  ],
  [
    "accept invite",
    () => acceptInvite("a@b.in", "C0DE", "pw"),
    "POST",
    "/v1/auth/accept-invite",
    { email: "a@b.in", inviteCode: "C0DE", password: "pw" },
    false,
  ],
  ["sign out", () => endSession("mds_1"), "POST", "/v1/auth/sign-out", undefined, true],
  [
    "password",
    () => changePassword("mds_1", "old", "new"),
    "POST",
    "/v1/dashboard/me/password",
    { currentPassword: "old", newPassword: "new" },
    true,
  ],
  ["team", () => listTeam("mds_1"), "GET", "/v1/dashboard/team", undefined, true],
  [
    "invite",
    () => inviteTeammate("mds_1", "A", "a@b.in", "viewer"),
    "POST",
    "/v1/dashboard/team/invites",
    { name: "A", email: "a@b.in", teamRole: "viewer" },
    true,
  ],
  [
    "role",
    () => setTeammateRole("mds_1", "dsh_1", "editor"),
    "PUT",
    "/v1/dashboard/team/dsh_1/role",
    { teamRole: "editor" },
    true,
  ],
  ["disable", () => disableTeammate("mds_1", "dsh_1"), "POST", "/v1/dashboard/team/dsh_1/disable", undefined, true],
  ["reinvite", () => reinviteTeammate("mds_1", "dsh_1"), "POST", "/v1/dashboard/team/dsh_1/invite", undefined, true],
  [
    "admin invite",
    () => createInvite("mds_1", { name: "A", email: "a@b.in", role: "brand", brandId: "brd_1" }),
    "POST",
    "/v1/admin/invites",
    { name: "A", email: "a@b.in", role: "brand", brandId: "brd_1" },
    true,
  ],
] as const)("%s", async (_name, call, method, path, body, withToken) => {
  const requests = stubFetch(200, { ok: true });
  await expect(call()).resolves.toEqual({ ok: true });
  expect(requests[0]).toMatchObject({ url: `http://localhost:8080${path}`, method });
  expect(requests[0]?.body).toEqual(body);
  expect(requests[0]?.headers["Authorization"]).toBe(withToken ? "Bearer mds_1" : undefined);
});
