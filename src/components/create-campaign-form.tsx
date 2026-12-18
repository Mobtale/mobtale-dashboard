"use client";

import { useActionState } from "react";
import { createCampaignFromForm } from "@/app/(dashboard)/admin/actions/create-campaign-from-form";
import { firstValue } from "@/lib/actions/first-value";
import type { FormState } from "@/lib/actions/form-state";
import type { AdminBrand } from "@/lib/api/types/admin-brand";
import type { PlacementChoice } from "@/lib/campaigns/placement-choice";
import { pollOptionMaxLength, pollQuestionMaxLength, pollTimeLimitMaxSeconds } from "@/lib/campaigns/poll-limits";
import { renditionsMax } from "@/lib/campaigns/rendition-limits";
import { gigTypeLabels } from "@/lib/tenants/gig-type-labels";
import { gigTypes } from "@/lib/tenants/gig-types";
import { tenantNameMaxLength } from "@/lib/tenants/tenant-name-max-length";
import { ActionNoticeBanner } from "./action-notice-banner";

const empty: FormState = { values: {} };
const renditionRows = Array.from({ length: renditionsMax }, (_, index) => index);

export function CreateCampaignForm({
  brands,
  placements,
  timeZone,
}: {
  brands: AdminBrand[];
  placements: PlacementChoice[];
  timeZone: string;
}) {
  const [state, formAction, pending] = useActionState(createCampaignFromForm, empty);
  const value = (key: string) => firstValue(state.values, key);
  const pickedPlacements = state.values["placementIds"] ?? [];
  const heights = state.values["renditionHeightPx"] ?? [];
  const urls = state.values["renditionUrl"] ?? [];
  // key resets the uncontrolled fields to what was sent each time the state changes.
  const formKey = JSON.stringify(state.values);

  return (
    <form key={formKey} action={formAction} className="form wide">
      <ActionNoticeBanner notice={state.notice} />
      <fieldset>
        <legend>Campaign</legend>
        <label htmlFor="brandId">Brand</label>
        <select id="brandId" name="brandId" required defaultValue={value("brandId")}>
          {brands.map((brand) => (
            <option key={brand.brandId} value={brand.brandId}>
              {brand.name}
            </option>
          ))}
        </select>
        <label htmlFor="campaignName">Name</label>
        <input id="campaignName" name="name" required maxLength={tenantNameMaxLength} defaultValue={value("name")} />
        <label htmlFor="gigType">Gig type</label>
        <select id="gigType" name="gigType" defaultValue={value("gigType")}>
          {gigTypes.map((gigType) => (
            <option key={gigType} value={gigType}>
              {gigTypeLabels[gigType]}
            </option>
          ))}
        </select>
      </fieldset>
      <fieldset>
        <legend>Money</legend>
        <label htmlFor="priceRupees">Price per verified view, in rupees</label>
        <input id="priceRupees" name="priceRupees" inputMode="decimal" required defaultValue={value("priceRupees")} />
        <label htmlFor="rewardCredits">User reward, in credits</label>
        <input
          id="rewardCredits"
          name="rewardCredits"
          inputMode="numeric"
          required
          defaultValue={value("rewardCredits")}
        />
        <p className="label">
          The reward's value must be below the price; the API checks this with the credit value it is set up with.
        </p>
        <label htmlFor="dailyBudgetRupees">Daily spend cap in rupees (optional)</label>
        <input
          id="dailyBudgetRupees"
          name="dailyBudgetRupees"
          inputMode="decimal"
          defaultValue={value("dailyBudgetRupees")}
        />
      </fieldset>
      <fieldset>
        <legend>Schedule ({timeZone})</legend>
        <label htmlFor="startsAt">Starts</label>
        <input id="startsAt" name="startsAt" type="datetime-local" required defaultValue={value("startsAt")} />
        <label htmlFor="endsAt">Ends (optional)</label>
        <input id="endsAt" name="endsAt" type="datetime-local" defaultValue={value("endsAt")} />
      </fieldset>
      <fieldset>
        <legend>Placements</legend>
        {placements.length === 0 && <p className="label">No placements yet. Add one on an app page first.</p>}
        {placements.map((placement) => (
          <label key={placement.placementId} className="confirm">
            <input
              type="checkbox"
              name="placementIds"
              value={placement.placementId}
              defaultChecked={pickedPlacements.includes(placement.placementId)}
            />
            {placement.label}
          </label>
        ))}
      </fieldset>
      <fieldset>
        <legend>Video</legend>
        <label htmlFor="durationSeconds">Length in seconds</label>
        <input
          id="durationSeconds"
          name="durationSeconds"
          inputMode="decimal"
          required
          defaultValue={value("durationSeconds")}
        />
        <label htmlFor="thumbnailUrl">Thumbnail https address</label>
        <input id="thumbnailUrl" name="thumbnailUrl" type="url" required defaultValue={value("thumbnailUrl")} />
        <p className="label">Renditions: one https video address per height. Leave rows you don't need empty.</p>
        {renditionRows.map((row) => (
          <div key={row} className="actions">
            <input
              name="renditionHeightPx"
              inputMode="numeric"
              placeholder="480"
              aria-label={`Rendition ${row + 1} height in pixels`}
              defaultValue={heights[row] ?? ""}
            />
            <input
              name="renditionUrl"
              type="url"
              placeholder="https://cdn.example.com/480.mp4"
              aria-label={`Rendition ${row + 1} address`}
              defaultValue={urls[row] ?? ""}
            />
          </div>
        ))}
      </fieldset>
      <fieldset>
        <legend>Poll</legend>
        <label htmlFor="pollQuestion">Question</label>
        <input
          id="pollQuestion"
          name="pollQuestion"
          required
          maxLength={pollQuestionMaxLength}
          defaultValue={value("pollQuestion")}
        />
        <label htmlFor="pollOptions">Options, one per line (2 to 6, up to {pollOptionMaxLength} characters each)</label>
        <textarea id="pollOptions" name="pollOptions" rows={4} required defaultValue={value("pollOptions")} />
        <label htmlFor="pollTimeLimitSeconds">Time limit in seconds (optional, up to {pollTimeLimitMaxSeconds})</label>
        <input
          id="pollTimeLimitSeconds"
          name="pollTimeLimitSeconds"
          inputMode="numeric"
          defaultValue={value("pollTimeLimitSeconds")}
        />
      </fieldset>
      <p className="label">
        The campaign is saved as a draft with no budget. Nothing serves until you fund and approve it.
      </p>
      <button type="submit" disabled={pending}>
        Save draft
      </button>
    </form>
  );
}
