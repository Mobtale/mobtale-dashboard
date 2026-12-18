import type { Environment } from "../api/types/environment";

// Dates are YYYY-MM-DD in the business time zone, both included.
export type ReportFilter = {
  from: string;
  to: string;
  environment?: Environment;
};
