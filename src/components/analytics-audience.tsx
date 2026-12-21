import type { AudienceReport } from "@/lib/api/types/audience-report";
import { formatCount } from "@/lib/format/format-count";
import { ratioOf } from "@/lib/format/ratio-of";
import { daySeries } from "@/lib/publisher/day-series";
import type { ReportFilter } from "@/lib/reports/report-filter";
import { LineChart } from "./line-chart";
import { StatCard } from "./stat-card";

export function AnalyticsAudience({ audience, filter }: { audience: AudienceReport; filter: ReportFilter }) {
  const t = audience.totals;
  return (
    <>
      <div className="cards">
        <StatCard label="Active users" value={formatCount(t.activeUsers)} hint="Opened your app with the SDK" />
        <StatCard label="Users reached" value={formatCount(t.usersReached)} hint="Served at least one gig" />
        <StatCard label="Users who started" value={formatCount(t.usersStarted)} hint="Began at least one gig" />
        <StatCard label="Users who earned" value={formatCount(t.usersVerified)} hint="At least one verified gig" />
        <StatCard label="Repeat participants" value={formatCount(t.repeatUsers)} hint="More than one verified gig" />
        <StatCard
          label="Verified per earning user"
          value={ratioOf(t.verified, t.usersVerified)}
          hint="Verified gigs per user who earned"
        />
      </div>
      <section className="card panel" style={{ marginTop: 12 }}>
        <h2>Daily active users</h2>
        <LineChart
          label="Active users"
          formatValue={formatCount}
          points={daySeries(
            filter.from,
            filter.to,
            audience.days.map((day) => ({ day: day.day, value: day.activeUsers })),
          )}
        />
      </section>
      <section className="card panel" style={{ marginTop: 12 }}>
        <h2>Users reached per day</h2>
        <LineChart
          label="Users reached"
          formatValue={formatCount}
          points={daySeries(
            filter.from,
            filter.to,
            audience.days.map((day) => ({ day: day.day, value: day.usersReached })),
          )}
        />
      </section>
      <p className="label">
        Users are your own user references, counted once per environment; Mobtale never sees who they are. Active users
        are counted on the day their SDK session started, whether or not they saw a gig, and the campaign filter doesn't
        apply to them. Daily counts can't be added up, since one user can come back on several days.
      </p>
    </>
  );
}
