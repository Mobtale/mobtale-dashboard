"use client";

import { PageLoadError } from "@/components/page-load-error";

export default function DashboardPageError(props: { error: Error & { digest?: string }; reset: () => void }) {
  return <PageLoadError {...props} />;
}
