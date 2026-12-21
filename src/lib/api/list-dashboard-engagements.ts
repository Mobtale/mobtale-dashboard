import { backendGet } from "./backend-get";
import { listQuery } from "./list-query";
import type { PublisherEngagementPage } from "./types/publisher-engagement-page";
import type { PublisherEngagementStatus } from "./types/publisher-engagement-status";

export function listDashboardEngagements(
  token: string,
  options: { status?: PublisherEngagementStatus | undefined; cursor?: string | undefined } = {},
): Promise<PublisherEngagementPage> {
  return backendGet<PublisherEngagementPage>(
    `/v1/dashboard/engagements${listQuery({ status: options.status, cursor: options.cursor })}`,
    token,
  );
}
