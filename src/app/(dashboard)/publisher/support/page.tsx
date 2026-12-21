import { SupportView, type SupportSearchParams } from "@/components/support-view";

export default function SupportPage({ searchParams }: { searchParams: Promise<SupportSearchParams> }) {
  return <SupportView searchParams={searchParams} />;
}
