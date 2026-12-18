import type { CreateCampaignRequest } from "../api/types/create-campaign-request";

export type CampaignFormCheck = { ok: true; request: CreateCampaignRequest } | { ok: false; code: string };
