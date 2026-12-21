import { expect, it } from "vitest";
import { readPayoutProfile } from "./read-payout-profile";

// Made-up details in the shape of Indian bank and tax numbers.
const valid = {
  accountHolderName: " Shoply   Media ",
  registeredAddress: "12 Test Lane,\n Siliguri 734001",
  accountNumber: "0001 2345-6789",
  accountNumberAgain: "000123456789",
  ifsc: "test0abc123",
  pan: "abcde1234f",
  gstin: "27abcde1234f1z5",
};

function form(values: Record<string, string>): FormData {
  const data = new FormData();
  for (const [name, value] of Object.entries(values)) data.set(name, value);
  return data;
}

it("tidies a valid profile the way the API does", () => {
  expect(readPayoutProfile(form(valid))).toEqual({
    ok: true,
    request: {
      accountHolderName: "Shoply Media",
      registeredAddress: "12 Test Lane, Siliguri 734001",
      accountNumber: "000123456789",
      ifsc: "TEST0ABC123",
      pan: "ABCDE1234F",
      gstin: "27ABCDE1234F1Z5",
    },
  });
  const noGstin = readPayoutProfile(form({ ...valid, gstin: "" }));
  expect(noGstin.ok && "gstin" in noGstin.request).toBe(false);
});

it.each([
  [{ accountHolderName: "S" }, "INVALID_ACCOUNT_HOLDER"],
  [{ registeredAddress: "Siliguri" }, "INVALID_ADDRESS"],
  [{ accountNumber: "12345678", accountNumberAgain: "12345678" }, "INVALID_ACCOUNT_NUMBER"],
  [{ accountNumberAgain: "000123456780" }, "ACCOUNT_NUMBERS_DIFFER"],
  [{ ifsc: "TEST1ABC123" }, "INVALID_IFSC"],
  [{ pan: "ABCD12345F" }, "INVALID_PAN"],
  [{ gstin: "27ZYXWV9876A1Z5" }, "INVALID_GSTIN"],
])("refuses %o with %s", (change, code) => {
  expect(readPayoutProfile(form({ ...valid, ...change }))).toEqual({ ok: false, code });
});
