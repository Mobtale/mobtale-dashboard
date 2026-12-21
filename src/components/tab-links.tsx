import Link from "next/link";

export type TabLink = { label: string; href: string; active: boolean };

// Tabs are plain links, so each tab has its own address and works without JavaScript.
export function TabLinks({ tabs }: { tabs: TabLink[] }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((tab) => (
        <Link
          key={tab.href}
          href={tab.href}
          role="tab"
          aria-selected={tab.active}
          className={tab.active ? "tab active" : "tab"}
        >
          {tab.label}
        </Link>
      ))}
    </div>
  );
}
