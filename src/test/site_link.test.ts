import { describe, expect, it } from "vitest";

import { isDocsPath } from "@/lib/site";

describe("docs paths", () => {
  it("knows the docs live under /docs", () => {
    expect(isDocsPath("/docs")).toBe(true);
    expect(isDocsPath("/docs/self-hosting/set-up-a-server")).toBe(true);
    expect(isDocsPath("/docs#search")).toBe(true);
    expect(isDocsPath("/pricing")).toBe(false);
  });

  it("does not mistake a page that only starts with docs for the docs", () => {
    expect(isDocsPath("/docsearch")).toBe(false);
  });
});
