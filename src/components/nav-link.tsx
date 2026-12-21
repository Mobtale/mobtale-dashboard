"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Marks the link of the section the page is in, so a deep page still lights up its nav item.
export function NavLink({ href, label, exact }: { href: string; label: string; exact: boolean }) {
  const pathname = usePathname();
  const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link href={href} className={active ? "nav-link active" : "nav-link"} aria-current={active ? "page" : undefined}>
      {label}
    </Link>
  );
}
