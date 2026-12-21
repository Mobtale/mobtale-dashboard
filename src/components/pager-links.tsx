import Link from "next/link";

// Newest-first paging: back to the first page, or on to the next with its cursor.
export function PagerLinks({
  base,
  cursor,
  nextCursor,
}: {
  base: string;
  cursor: string | undefined;
  nextCursor: string | undefined;
}) {
  const join = base.includes("?") ? "&" : "?";
  return (
    <p className="pager">
      {cursor ? <Link href={base}>Newest</Link> : null}
      {nextCursor ? <Link href={`${base}${join}cursor=${encodeURIComponent(nextCursor)}`}>Older</Link> : null}
    </p>
  );
}
