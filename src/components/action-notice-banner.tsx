import type { ActionNotice } from "@/lib/actions/action-notice";

export function ActionNoticeBanner({ notice }: { notice: ActionNotice | undefined }) {
  if (!notice) return null;
  return (
    <p role="status" className={`notice ${notice.tone}`}>
      {notice.text}
    </p>
  );
}
