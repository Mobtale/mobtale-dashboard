import type { FormAction } from "@/lib/actions/form-action";
import { ConfirmField } from "./confirm-field";

// Fields start empty every time, so a saved number never reaches the page.
export function SetPayoutProfileForm({ action, replacing }: { action: FormAction; replacing: boolean }) {
  return (
    <form action={action} className="card form">
      <h2>{replacing ? "Change payment profile" : "Add payment profile"}</h2>
      <p className="label">Where Mobtale sends your payouts. Every detail is replaced at once.</p>
      <label htmlFor="accountHolderName">Legal name, as the bank has it</label>
      <input
        id="accountHolderName"
        name="accountHolderName"
        required
        minLength={2}
        maxLength={120}
        autoComplete="off"
      />
      <label htmlFor="registeredAddress">Registered address</label>
      <textarea id="registeredAddress" name="registeredAddress" required minLength={10} maxLength={300} rows={3} />
      <label htmlFor="accountNumber">Bank account number</label>
      <input id="accountNumber" name="accountNumber" required inputMode="numeric" autoComplete="off" />
      <label htmlFor="accountNumberAgain">Account number again</label>
      <input id="accountNumberAgain" name="accountNumberAgain" required inputMode="numeric" autoComplete="off" />
      <label htmlFor="ifsc">IFSC</label>
      <input id="ifsc" name="ifsc" required maxLength={11} autoComplete="off" placeholder="ABCD0123456" />
      <label htmlFor="pan">PAN</label>
      <input id="pan" name="pan" required maxLength={10} autoComplete="off" placeholder="ABCDE1234F" />
      <label htmlFor="gstin">GSTIN (optional)</label>
      <input id="gstin" name="gstin" maxLength={15} autoComplete="off" />
      <ConfirmField text="These are my organisation's details. Mobtale will pay to this account from the next payout." />
      <button type="submit">Save payment profile</button>
    </form>
  );
}
