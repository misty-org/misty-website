import { describe, expect, it } from "vitest";

import { resolveAPIBase } from "../lib/api_base";

describe("resolveAPIBase", () => {
  it("uses Misty's API by default", () => {
    expect(resolveAPIBase("")).toBe("https://api.mistysys.com/v1");
    expect(resolveAPIBase("   ")).toBe("https://api.mistysys.com/v1");
  });

  it("normalizes an explicitly configured API base", () => {
    expect(resolveAPIBase("/custom/api/")).toBe("/custom/api");
  });
});
