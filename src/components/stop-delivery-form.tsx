import { stopDelivery } from "@/app/(dashboard)/admin/actions/stop-delivery";
import { emergencyStopReasonMaxLength } from "@/lib/api/emergency-stop-reason-max-length";
import { ConfirmField } from "./confirm-field";

export function StopDeliveryForm() {
  return (
    <form action={stopDelivery} className="card form">
      <h2>Stop all gig delivery</h2>
      <p className="label">
        Every ad request gets no gigs until you clear the stop. Gigs already started can still finish and pay.
      </p>
      <label htmlFor="reason">Reason</label>
      <textarea id="reason" name="reason" required maxLength={emergencyStopReasonMaxLength} rows={3} />
      <ConfirmField text="I want to stop gig delivery for every publisher now." />
      <button type="submit" className="danger-button">
        Stop delivery
      </button>
    </form>
  );
}
