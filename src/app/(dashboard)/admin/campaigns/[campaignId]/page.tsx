import { notFound } from "next/navigation";
import { ActionNoticeBanner } from "@/components/action-notice-banner";
import { CampaignStatusActions } from "@/components/campaign-status-actions";
import { FundCampaignForm } from "@/components/fund-campaign-form";
import { StatCard } from "@/components/stat-card";
import type { ActionSearchParams } from "@/lib/actions/action-search-params";
import { readActionNotice } from "@/lib/actions/read-action-notice";
import { ApiError } from "@/lib/api/api-error";
import { getAdminCampaign } from "@/lib/api/get-admin-campaign";
import { getBrand } from "@/lib/api/get-brand";
import { getPlacement } from "@/lib/api/get-placement";
import { nameOrNothing } from "@/lib/api/name-or-nothing";
import { requirePathAccess } from "@/lib/auth/require-path-access";
import { requireSignedInActor } from "@/lib/auth/require-signed-in-actor";
import { campaignActionsForStatus } from "@/lib/campaigns/campaign-actions-for-status";
import { canFundCampaign } from "@/lib/campaigns/can-fund-campaign";
import { isCampaignId } from "@/lib/campaigns/is-campaign-id";
import { isRefundPending } from "@/lib/campaigns/is-refund-pending";
import { newFundIdempotencyKey } from "@/lib/campaigns/new-fund-idempotency-key";
import { formatDateTime } from "@/lib/format/format-date-time";
import { formatPaise } from "@/lib/format/format-paise";
import { nameOrId } from "@/lib/format/name-or-id";

export default async function AdminCampaignPage({
  params,
  searchParams,
}: {
  params: Promise<{ campaignId: string }>;
  searchParams: Promise<ActionSearchParams>;
}) {
  const { actor, token } = await requireSignedInActor();
  requirePathAccess(actor.role, "/admin/campaigns");
  const { campaignId } = await params;
  if (!isCampaignId(campaignId)) notFound();
  const campaign = await getAdminCampaign(token, campaignId).catch((error: unknown) => {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  });
  const [brandName, placementNames] = await Promise.all([
    nameOrNothing(getBrand(token, campaign.brandId)),
    Promise.all(campaign.placementIds.map((placementId) => nameOrNothing(getPlacement(token, placementId)))),
  ]);
  const placementLabels = campaign.placementIds.map((placementId, i) => nameOrId(placementNames[i], placementId));
  const notice = readActionNotice(await searchParams);

  return (
    <>
      <h1>{campaign.name}</h1>
      <ActionNoticeBanner notice={notice} />
      <div className="cards">
        <StatCard label="Status" value={campaign.status} />
        <StatCard label="Serving now" value={campaign.servingNow ? "Yes" : "No"} />
        <StatCard label="Budget left" value={formatPaise(campaign.budgetPaise)} />
        <StatCard label="Spent today" value={formatPaise(campaign.spentTodayPaise)} />
        <StatCard label="Price per view" value={formatPaise(campaign.pricePaise)} />
        <StatCard label="User reward" value={`${campaign.rewardCredits} credits`} />
        {campaign.dailyBudgetPaise !== undefined && (
          <StatCard label="Daily cap" value={formatPaise(campaign.dailyBudgetPaise)} />
        )}
        <StatCard label="Starts" value={formatDateTime(campaign.startsAt)} />
        {campaign.endsAt && <StatCard label="Ends" value={formatDateTime(campaign.endsAt)} />}
        {campaign.refundedAt && <StatCard label="Budget refunded" value={formatDateTime(campaign.refundedAt)} />}
        {isRefundPending(campaign) && <StatCard label="Refund" value="After gigs in progress finish" />}
      </div>
      <p className="label">
        Brand {nameOrId(brandName, campaign.brandId)} · Placements {placementLabels.join(", ")}
      </p>
      <div className="forms">
        <CampaignStatusActions campaignId={campaign.campaignId} actions={campaignActionsForStatus(campaign.status)} />
        {canFundCampaign(campaign.status) && (
          <FundCampaignForm campaignId={campaign.campaignId} idempotencyKey={newFundIdempotencyKey()} />
        )}
      </div>
    </>
  );
}
