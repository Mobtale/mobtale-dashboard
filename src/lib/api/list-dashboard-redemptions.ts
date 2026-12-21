import { backendGet } from "./backend-get";
import { listQuery } from "./list-query";
import type { PublisherRedemptionPage } from "./types/publisher-redemption-page";
import type { RedemptionStatus } from "./types/redemption-status";

export function listDashboardRedemptions(
  token: string,
  options: { status?: RedemptionStatus | undefined; cursor?: string | undefined } = {},
): Promise<PublisherRedemptionPage> {
  return backendGet<PublisherRedemptionPage>(
    `/v1/dashboard/redemptions${listQuery({ status: options.status, cursor: options.cursor })}`,
    token,
  );
}
