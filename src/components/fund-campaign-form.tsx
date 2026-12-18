import { fundCampaignFromForm } from "@/app/(dashboard)/admin/actions/fund-campaign-from-form";
import { ConfirmField } from "./confirm-field";

export function FundCampaignForm({ campaignId, idempotencyKey }: { campaignId: string; idempotencyKey: string }) {
  return (
    <form action={fundCampaignFromForm} className="card form">
      <h2>Add budget</h2>
      <p className="label">Moves money from the brand's balance into this campaign.</p>
      <input type="hidden" name="campaignId" value={campaignId} />
      <input type="hidden" name="idempotencyKey" value={idempotencyKey} />
      <label htmlFor="amountRupees">Amount in rupees</label>
      <input id="amountRupees" name="amountRupees" inputMode="decimal" required placeholder="5000" />
      <ConfirmField text="I want to move this amount from the brand into the campaign." />
      <button type="submit">Add budget</button>
    </form>
  );
}
