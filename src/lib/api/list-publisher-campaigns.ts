import { backendGet } from "./backend-get";
import { listQuery } from "./list-query";
import type { CampaignPhase } from "./types/campaign-phase";
import type { PublisherCampaignPage } from "./types/publisher-campaign-page";

export function listPublisherCampaigns(
  token: string,
  options: { phase?: CampaignPhase | undefined; cursor?: string | undefined } = {},
): Promise<PublisherCampaignPage> {
  return backendGet<PublisherCampaignPage>(
    `/v1/dashboard/publisher-campaigns${listQuery({ phase: options.phase, cursor: options.cursor })}`,
    token,
  );
}
