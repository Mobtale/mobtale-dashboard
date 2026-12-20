"use client";

import { PageLoadError } from "@/components/page-load-error";

// Catches what the dashboard layout itself throws, such as the sign-in check
// failing while the API is down, which the dashboard's own error page can't.
export default function AppError(props: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main>
      <PageLoadError {...props} />
    </main>
  );
}
