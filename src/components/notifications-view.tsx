import { markNotificationsReadFromForm } from "@/app/(dashboard)/actions/mark-notifications-read-from-form";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { listAnnouncements } from "@/lib/api/list-announcements";
import { listNotifications } from "@/lib/api/list-notifications";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { readPayoutCursor } from "@/lib/payouts/read-payout-cursor";
import { readTab } from "@/lib/publisher/read-tab";
import { loadReport } from "@/lib/reports/load-report";
import { roleBasePath } from "@/lib/roles/role-base-path";
import { ActionNoticeBanner } from "./action-notice-banner";
import { AnnouncementsList } from "./announcements-list";
import { NotificationsList } from "./notifications-list";
import { PageHead } from "./page-head";
import { PagerLinks } from "./pager-links";
import { PostAnnouncementForm } from "./post-announcement-form";
import { ReportNotice } from "./report-notice";
import { StatusPill } from "./status-pill";
import { TabLinks } from "./tab-links";

export type NotificationsSearchParams = ActionSearchParams & {
  tab?: string | string[] | undefined;
  cursor?: string | string[] | undefined;
};

// The same page for every role, under its own base path.
export async function NotificationsView({ searchParams }: { searchParams: Promise<NotificationsSearchParams> }) {
  const { actor, token } = await requireSignedInActor();
  const path = `${roleBasePath(actor.role)}/notifications`;
  requirePathAccess(actor.role, path);
  const params = await searchParams;
  const tab = readTab(params.tab, ["notifications", "announcements"] as const);
  const cursor = readPayoutCursor(params.cursor);
  const tabs = (
    <TabLinks
      tabs={[
        { label: "Notifications", href: path, active: tab === "notifications" },
        { label: "Announcements", href: `${path}?tab=announcements`, active: tab === "announcements" },
      ]}
    />
  );
  const head = (
    <PageHead title="Notifications" description="News about your account, and announcements from Mobtale." />
  );
  const notice = <ActionNoticeBanner notice={readActionNotice(params)} />;

  if (tab === "announcements") {
    const page = await loadReport(() => listAnnouncements(token, cursor));
    return (
      <>
        {head}
        {tabs}
        {notice}
        <ReportNotice result={page}>
          {(data) => (
            <>
              <AnnouncementsList items={data.items} showAudience={actor.role === "super_admin"} />
              <PagerLinks base={`${path}?tab=announcements`} cursor={cursor} nextCursor={data.nextCursor} />
            </>
          )}
        </ReportNotice>
        {actor.role === "super_admin" ? (
          <div className="forms">
            <PostAnnouncementForm />
          </div>
        ) : null}
      </>
    );
  }

  const page = await loadReport(() => listNotifications(token, cursor));
  return (
    <>
      {head}
      {tabs}
      {notice}
      <ReportNotice result={page}>
        {(data) => (
          <>
            <div className="page-head">
              <StatusPill
                text={data.unreadCount === 0 ? "All read" : `${data.unreadCount} unread`}
                tone={data.unreadCount === 0 ? "neutral" : "warn"}
              />
              {data.unreadCount > 0 ? (
                <form action={markNotificationsReadFromForm}>
                  <button type="submit" className="quiet">
                    Mark all read
                  </button>
                </form>
              ) : null}
            </div>
            <NotificationsList items={data.items} />
            <PagerLinks base={path} cursor={cursor} nextCursor={data.nextCursor} />
          </>
        )}
      </ReportNotice>
    </>
  );
}
