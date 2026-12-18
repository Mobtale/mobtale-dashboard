import { expect, it } from "vitest";
import { ApiError } from "../api/api-error";
import { loadReport } from "./load-report";

it("passes the data through", async () => {
  await expect(loadReport(async () => ({ rows: [] }))).resolves.toEqual({ data: { rows: [] } });
});

it("shows the backend's reason for a refused range", async () => {
  const refused = new ApiError(
    "INVALID_REQUEST",
    "events: the date range is longer than the server allows",
    400,
    "req_1",
  );
  const result = await loadReport(() => Promise.reject(refused));
  expect(result).toEqual({
    notice: {
      tone: "danger",
      text: "The date range is longer than the server allows. (INVALID_REQUEST, request req_1)",
    },
  });
});

it("says so when the API does not serve the report yet", async () => {
  const missing = new ApiError("MALFORMED_RESPONSE", "HTTP 404", 404);
  const result = await loadReport(() => Promise.reject(missing));
  expect(result).toEqual({ notice: { tone: "danger", text: "This report is not available from the API yet." } });
});

it("rethrows anything that is not an API error", async () => {
  await expect(loadReport(() => Promise.reject(new TypeError("bug")))).rejects.toThrow("bug");
});
