import type { SetPayoutProfileRequest } from "../api/types/set-payout-profile-request";

export type PayoutProfileRead = { ok: true; request: SetPayoutProfileRequest } | { ok: false; code: string };

const accountNumberPattern = /^[0-9]{9,18}$/;
const ifscPattern = /^[A-Z]{4}0[A-Z0-9]{6}$/;
const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const gstinPattern = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;

// The same checks the API makes, so a mistake gets a message naming the field.
export function readPayoutProfile(formData: FormData): PayoutProfileRead {
  const text = (name: string) => String(formData.get(name) ?? "");
  const squash = (name: string) => text(name).replace(/[\s-]/g, "");
  const words = (name: string) => text(name).split(/\s+/).filter(Boolean).join(" ");
  const accountHolderName = words("accountHolderName");
  const registeredAddress = words("registeredAddress");
  const accountNumber = squash("accountNumber");
  const ifsc = squash("ifsc").toUpperCase();
  const pan = squash("pan").toUpperCase();
  const gstin = squash("gstin").toUpperCase();
  if ([...accountHolderName].length < 2 || [...accountHolderName].length > 120)
    return { ok: false, code: "INVALID_ACCOUNT_HOLDER" };
  if ([...registeredAddress].length < 10 || [...registeredAddress].length > 300)
    return { ok: false, code: "INVALID_ADDRESS" };
  if (!accountNumberPattern.test(accountNumber)) return { ok: false, code: "INVALID_ACCOUNT_NUMBER" };
  if (accountNumber !== squash("accountNumberAgain")) return { ok: false, code: "ACCOUNT_NUMBERS_DIFFER" };
  if (!ifscPattern.test(ifsc)) return { ok: false, code: "INVALID_IFSC" };
  if (!panPattern.test(pan)) return { ok: false, code: "INVALID_PAN" };
  if (gstin !== "" && (!gstinPattern.test(gstin) || gstin.slice(2, 12) !== pan))
    return { ok: false, code: "INVALID_GSTIN" };
  return {
    ok: true,
    request: { accountHolderName, registeredAddress, accountNumber, ifsc, pan, ...(gstin === "" ? {} : { gstin }) },
  };
}
