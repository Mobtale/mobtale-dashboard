import { expect, it } from "vitest";
import { toApiError } from "./to-api-error";

it("keeps the backend's code and request id", async () => {
  const response = new Response(
    JSON.stringify({ code: "FORBIDDEN", message: "no", requestId: "req_1", retryable: false }),
    { status: 403 },
  );
  await expect(toApiError(response)).resolves.toMatchObject({ code: "FORBIDDEN", status: 403, requestId: "req_1" });
});

it("marks a body-less error as malformed", async () => {
  await expect(toApiError(new Response(null, { status: 502 }))).resolves.toMatchObject({
    code: "MALFORMED_RESPONSE",
    status: 502,
  });
});
