import { clearDeliveryStop } from "@/app/(dashboard)/admin/actions/clear-delivery-stop";
import { ConfirmField } from "./confirm-field";

export function ClearStopForm({ reason }: { reason: string }) {
  return (
    <form action={clearDeliveryStop} className="card form">
      <h2>Delivery is stopped</h2>
      <p className="label">Reason given: {reason}</p>
      <ConfirmField text="The problem is fixed and gigs can serve again." />
      <button type="submit">Clear the stop</button>
    </form>
  );
}
