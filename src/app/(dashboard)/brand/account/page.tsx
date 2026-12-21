import { AccountView } from "@/components/account-view";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";

export default function AccountPage({ searchParams }: { searchParams: Promise<ActionSearchParams> }) {
  return <AccountView searchParams={searchParams} />;
}
