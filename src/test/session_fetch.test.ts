import { beforeEach, expect, it, vi } from "vitest";
vi.mock("../lib/api_base", () => ({ apiBase: "/api" }));

beforeEach(() => {
  vi.restoreAllMocks();
  vi.resetModules();
});

it("refreshes an expired account cookie and retries the request", async () => {
  const fetch = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(new Response(null, { status: 401 }))
    .mockResolvedValueOnce(new Response(null, { status: 204 }))
    .mockResolvedValueOnce(new Response("{}", { status: 200 }));
  const { sessionFetch } = await import("../lib/session_fetch");
  expect((await sessionFetch("/api/me")).status).toBe(200);
  expect(fetch.mock.calls.map(([url]) => url)).toEqual([
    "/api/me",
    "/api/auth/refresh",
    "/api/me",
  ]);
  expect(new Headers(fetch.mock.calls[1][1]?.headers).get("X-Misty-CSRF")).toBe(
    "1",
  );
});

it.each(["/login", "/auth/second-factor", "/auth/google/complete", "/auth/web-handoff"])(
  "never attempts refresh when signing in through %s is refused",
  async (path) => {
    const fetch = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(null, { status: 401 }));
    const { sessionFetch } = await import("../lib/session_fetch");
    expect((await sessionFetch(`/api${path}`, { method: "POST" })).status).toBe(401);
    expect(fetch).toHaveBeenCalledOnce();
  },
);

function decodePart(part: string) {
  return JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));
}

it("signs every request with the device's key", async () => {
  const fetch = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(new Response("{}", { status: 200 }))
    .mockResolvedValueOnce(new Response("{}", { status: 200 }));
  const { sessionFetch } = await import("../lib/session_fetch");
  await sessionFetch("/api/me?fresh=1", { method: "PUT" });
  await sessionFetch("/api/me");
  const proofs = fetch.mock.calls.map(([, init]) => new Headers(init?.headers).get("DPoP") ?? "");
  const [header, claims] = proofs[0].split(".").slice(0, 2).map(decodePart);
  expect(header).toMatchObject({ typ: "dpop+jwt", alg: "ES256", jwk: { kty: "EC", crv: "P-256" } });
  expect(header.jwk.d).toBeUndefined();
  expect(claims).toMatchObject({ htm: "PUT", htu: new URL("/api/me", location.href).href });
  expect(claims.jti).not.toBe(decodePart(proofs[1].split(".")[1]).jti);
  expect(decodePart(proofs[1].split(".")[0]).jwk).toEqual(header.jwk);
});

it("asks again once with the nonce the server gave", async () => {
  const fetch = vi
    .spyOn(globalThis, "fetch")
    .mockResolvedValueOnce(
      new Response(null, {
        status: 401,
        headers: { "DPoP-Nonce": "fresh-nonce", "WWW-Authenticate": 'DPoP error="use_dpop_nonce"' },
      }),
    )
    .mockResolvedValueOnce(new Response("{}", { status: 200 }));
  const { sessionFetch } = await import("../lib/session_fetch");
  expect((await sessionFetch("/api/me")).status).toBe(200);
  expect(fetch).toHaveBeenCalledTimes(2);
  const retried = new Headers(fetch.mock.calls[1][1]?.headers).get("DPoP") ?? "";
  expect(decodePart(retried.split(".")[1]).nonce).toBe("fresh-nonce");
});
