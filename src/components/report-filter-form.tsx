import { reportQuery } from "@/lib/reports/report-query";
import type { ReportFilter } from "@/lib/reports/report-filter";
import { environments } from "@/lib/tenants/environments";

// A plain GET form, so the filter lives in the page's address and works without JavaScript.
export function ReportFilterForm({ path, filter }: { path: string; filter: ReportFilter }) {
  return (
    <form method="get" action={path} className="filters">
      <label>
        <span className="label">From</span>
        <input type="date" name="from" defaultValue={filter.from} required />
      </label>
      <label>
        <span className="label">To</span>
        <input type="date" name="to" defaultValue={filter.to} required />
      </label>
      <label>
        <span className="label">Environment</span>
        <select name="environment" defaultValue={filter.environment ?? ""}>
          <option value="">All</option>
          {environments.map((environment) => (
            <option key={environment} value={environment}>
              {environment}
            </option>
          ))}
        </select>
      </label>
      <button type="submit">Show</button>
      <a href={`/reports/export${reportQuery(filter)}`} download>
        Download events as CSV
      </a>
    </form>
  );
}
