import { NotificationsView, type NotificationsSearchParams } from "@/components/notifications-view";

export default function NotificationsPage({ searchParams }: { searchParams: Promise<NotificationsSearchParams> }) {
  return <NotificationsView searchParams={searchParams} />;
}
