"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

// Shown when a page's data can't be loaded, such as when the API is down, in
// place of a blank error page. The reference matches the server log entry.
export function PageLoadError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();
  const [isRetrying, startRetry] = useTransition();
  return (
    <div className="card" role="alert" style={{ maxWidth: 520, display: "grid", gap: 12 }}>
      <h1>This page didn't load</h1>
      <p>The dashboard couldn't get this page's data from Mobtale. Try again in a moment.</p>
      {error.digest ? <p className="label">Reference: {error.digest}</p> : null}
      <div>
        <button
          type="button"
          disabled={isRetrying}
          onClick={() =>
            startRetry(() => {
              router.refresh();
              reset();
            })
          }
        >
          {isRetrying ? "Trying again…" : "Try again"}
        </button>
      </div>
    </div>
  );
}
