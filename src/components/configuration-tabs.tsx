import { TabLinks } from "./tab-links";

export type ConfigurationTab = "applications" | "placements" | "brands" | "categories" | "webhooks";

const tabs: { tab: ConfigurationTab; label: string; href: string }[] = [
  { tab: "applications", label: "Applications", href: "/publisher/apps" },
  { tab: "placements", label: "Placements", href: "/publisher/apps?tab=placements" },
  { tab: "brands", label: "Brand restrictions", href: "/publisher/blocked-brands" },
  { tab: "categories", label: "Category controls", href: "/publisher/blocked-categories" },
  { tab: "webhooks", label: "Webhooks", href: "/publisher/webhooks" },
];

export function ConfigurationTabs({ active }: { active: ConfigurationTab }) {
  return <TabLinks tabs={tabs.map((t) => ({ label: t.label, href: t.href, active: t.tab === active }))} />;
}
