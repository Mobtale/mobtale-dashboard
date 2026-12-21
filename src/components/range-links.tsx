import Link from "next/link";
import { presetFilter } from "@/lib/publisher/preset-filter";
import { rangePresets } from "@/lib/publisher/range-presets";
import { reportQuery } from "@/lib/reports/report-query";
import type { ReportFilter } from "@/lib/reports/report-filter";

// Quick ranges ending today, as links that keep the rest of the page's query.
export function RangeLinks({
  path,
  today,
  filter,
  keep = "",
}: {
  path: string;
  today: string;
  filter: ReportFilter;
  keep?: string;
}) {
  return (
    <div className="range-links">
      {rangePresets.map((preset) => {
        const target = presetFilter(today, preset.days, filter.environment);
        const active = target.from === filter.from && target.to === filter.to;
        return (
          <Link
            key={preset.days}
            href={`${path}${reportQuery(target)}${keep}`}
            className={active ? "chip active" : "chip"}
          >
            {preset.label}
          </Link>
        );
      })}
    </div>
  );
}
