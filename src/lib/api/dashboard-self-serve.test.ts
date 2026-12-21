import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { blockDashboardCategory } from "./block-dashboard-category";
import { closeSupportTicket } from "./close-support-ticket";
import { createDashboardApp } from "./create-dashboard-app";
import { createDashboardPlacement } from "./create-dashboard-placement";
import { getSupportTicket } from "./get-support-ticket";
import { issueDashboardApiCredential } from "./issue-dashboard-api-credential";
import { listAnnouncements } from "./list-announcements";
import { listDashboardApiCredentials } from "./list-dashboard-api-credentials";
import { listDashboardBlockedCategories } from "./list-dashboard-blocked-categories";
import { listNotifications } from "./list-notifications";
import { listSupportTickets } from "./list-support-tickets";
import { markNotificationsRead } from "./mark-notifications-read";
import { openSupportTicket } from "./open-support-ticket";
import { pauseDashboardPlacement } from "./pause-dashboard-placement";
import { postAnnouncement } from "./post-announcement";
import { replyToSupportTicket } from "./reply-to-support-ticket";
import { resumeDashboardPlacement } from "./resume-dashboard-placement";
import { revokeDashboardApiCredential } from "./revoke-dashboard-api-credential";
import { setBrandCategory } from "./set-brand-category";
import { unblockDashboardCategory } from "./unblock-dashboard-category";

afterEach(() => vi.unstubAllGlobals());

const t = "mdt_1";

it.each([
  ["blocked categories", () => listDashboardBlockedCategories(t), "GET", "/v1/dashboard/blocked-categories", undefined],
  [
    "block category",
    () => blockDashboardCategory(t, "gaming"),
    "PUT",
    "/v1/dashboard/blocked-categories/gaming",
    undefined,
  ],
  [
    "unblock category",
    () => unblockDashboardCategory(t, "gaming"),
    "DELETE",
    "/v1/dashboard/blocked-categories/gaming",
    undefined,
  ],
  [
    "set brand category",
    () => setBrandCategory(t, "brd_1", "finance"),
    "PUT",
    "/v1/admin/brands/brd_1/category",
    { category: "finance" },
  ],
  [
    "create app",
    () => createDashboardApp(t, { name: "A", platform: "web" }),
    "POST",
    "/v1/dashboard/apps",
    { name: "A", platform: "web" },
  ],
  [
    "create placement",
    () => createDashboardPlacement(t, "app_1", { name: "P", gigTypes: ["video_poll"] }),
    "POST",
    "/v1/dashboard/apps/app_1/placements",
    { name: "P", gigTypes: ["video_poll"] },
  ],
  ["pause", () => pauseDashboardPlacement(t, "plc_1"), "POST", "/v1/dashboard/placements/plc_1/pause", undefined],
  ["resume", () => resumeDashboardPlacement(t, "plc_1"), "POST", "/v1/dashboard/placements/plc_1/resume", undefined],
  ["keys", () => listDashboardApiCredentials(t, "app_1"), "GET", "/v1/dashboard/apps/app_1/api-credentials", undefined],
  [
    "issue key",
    () => issueDashboardApiCredential(t, "app_1", { environment: "live" }),
    "POST",
    "/v1/dashboard/apps/app_1/api-credentials",
    { environment: "live" },
  ],
  [
    "revoke key",
    () => revokeDashboardApiCredential(t, "crd_1"),
    "POST",
    "/v1/dashboard/api-credentials/crd_1/revoke",
    undefined,
  ],
  ["notifications", () => listNotifications(t, "c1"), "GET", "/v1/dashboard/notifications?cursor=c1", undefined],
  ["mark read", () => markNotificationsRead(t), "POST", "/v1/dashboard/notifications/read", undefined],
  ["announcements", () => listAnnouncements(t), "GET", "/v1/dashboard/announcements", undefined],
  [
    "post announcement",
    () => postAnnouncement(t, { audience: "everyone", title: "T", body: "B" }),
    "POST",
    "/v1/admin/announcements",
    { audience: "everyone", title: "T", body: "B" },
  ],
  [
    "tickets",
    () => listSupportTickets(t, { status: "open" }),
    "GET",
    "/v1/dashboard/support-tickets?status=open",
    undefined,
  ],
  [
    "open ticket",
    () => openSupportTicket(t, { subject: "S", topic: "other", body: "B" }),
    "POST",
    "/v1/dashboard/support-tickets",
    { subject: "S", topic: "other", body: "B" },
  ],
  ["ticket", () => getSupportTicket(t, "tkt_1"), "GET", "/v1/dashboard/support-tickets/tkt_1", undefined],
  [
    "reply",
    () => replyToSupportTicket(t, "tkt_1", "Hi"),
    "POST",
    "/v1/dashboard/support-tickets/tkt_1/messages",
    { body: "Hi" },
  ],
  ["close", () => closeSupportTicket(t, "tkt_1"), "POST", "/v1/dashboard/support-tickets/tkt_1/close", undefined],
] as const)("%s", async (_name, call, method, path, body) => {
  const requests = stubFetch(200, { ok: true });
  await expect(call()).resolves.toEqual({ ok: true });
  expect(requests[0]).toMatchObject({ url: `http://localhost:8080${path}`, method });
  expect(requests[0]?.body).toEqual(body);
});
