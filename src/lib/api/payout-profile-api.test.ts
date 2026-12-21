import { afterEach, expect, it, vi } from "vitest";
import { stubFetch } from "@/test/stub-fetch";
import { getAdminPayoutProfile } from "./get-admin-payout-profile";
import { getDashboardPayoutProfile } from "./get-dashboard-payout-profile";
import { revealAdminPayoutProfile } from "./reveal-admin-payout-profile";
import { setDashboardPayoutProfile } from "./set-dashboard-payout-profile";

afterEach(() => vi.unstubAllGlobals());

it("reads and sets the caller's own payout details", async () => {
  const requests = stubFetch(200, {});
  await getDashboardPayoutProfile("mds_1");
  const request = {
    accountHolderName: "Shoply Media",
    registeredAddress: "12 Test Lane, Siliguri 734001",
    accountNumber: "000123456789",
    ifsc: "TEST0ABC123",
    pan: "ABCDE1234F",
  };
  await setDashboardPayoutProfile("mds_1", request);
  expect(requests[0]).toMatchObject({ url: "http://localhost:8080/v1/dashboard/payout-profile", method: "GET" });
  expect(requests[1]).toMatchObject({
    url: "http://localhost:8080/v1/dashboard/payout-profile",
    method: "PUT",
    body: request,
  });
});

it("reads a publisher's details masked and reveals them with a POST", async () => {
  const requests = stubFetch(200, {});
  await getAdminPayoutProfile("mds_1", "pub_1");
  await revealAdminPayoutProfile("mds_1", "pub_1");
  expect(requests[0]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers/pub_1/payout-profile",
    method: "GET",
  });
  expect(requests[1]).toMatchObject({
    url: "http://localhost:8080/v1/admin/publishers/pub_1/payout-profile/reveal",
    method: "POST",
  });
});
