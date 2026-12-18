import { expect, it } from "vitest";
import { readFormValues } from "./read-form-values";

it("keeps text fields, repeated ones in order", () => {
  const data = new FormData();
  data.append("name", "Mango");
  data.append("placementIds", "plc_1");
  data.append("placementIds", "plc_2");
  data.append("$ACTION_ID_abc", "");
  data.append("upload", new File(["x"], "x.txt"));
  expect(readFormValues(data)).toEqual({ name: ["Mango"], placementIds: ["plc_1", "plc_2"] });
});
