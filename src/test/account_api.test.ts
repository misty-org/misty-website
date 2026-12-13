import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("../lib/api_base", () => ({ apiBase: "/api" }));

import {
  AccountDeletionBlockedError,
  avatarUrl,
  beginAccountDeletion,
  changePlan,
  changeSubscription,
  fetchAccountSettings,
  fetchInviteCode,
  fetchMe,
  fetchSubscription,
  fetchSubscriptionWithProof,
  logoutRequest,
  PlanChangeRefused,
  updateAccountSettings,
  updateUsername,
  uploadAvatar,
} from "../pages/AccountSettings/api";
import {
  AuthRequestError,
  beginGoogleSignIn,
  completeGoogleSignIn,
  confirmEmailSignIn,
  googleSignInErrorMessage,
  redeemWebHandoff,
  registerRequest,
  signInRequest,
} from "../pages/Auth/api";
import { fetchAccountProof, postProofForm } from "../lib/account_proof";
import { avatarOutline } from "../lib/avatar_decoration";
import { toInitials } from "../lib/format";
import { ACCOUNT_SUBSCRIPTION_URL } from "../lib/site";
import { useUserStore } from "../store/user_store";

type Route = (init: RequestInit | undefined) => Response | Promise<Response>;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

function serve(routes: Record<string, Route>) {
  const fetch = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const url = String(input);
    const route = routes[url];
    if (!route) return Promise.resolve(new Response(`no route for ${url}`, { status: 599 }));
    return Promise.resolve(route(init));
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

function bodyOf(fetch: ReturnType<typeof serve>, url: string) {
  const call = fetch.mock.calls.find(([input]) => String(input) === url);
  return call?.[1]?.body;
}

beforeEach(() => {
  sessionStorage.clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("account api", () => {
  it("reads the signed-in account with its cookie", async () => {
    const me = { id: "u1", username: "maya", email: "m@x.dev", provider: "misty", created_at: "2026-01-01" };
    const fetch = serve({ "/api/me": () => json(me) });
    await expect(fetchMe()).resolves.toEqual(me);
    const init = fetch.mock.calls[0][1]!;
    expect(init.credentials).toBe("include");
    expect(new Headers(init.headers).get("X-Misty-CSRF")).toBe("1");
  });

  it("carries the server's words and status when a request fails", async () => {
    serve({ "/api/me": () => new Response("  account gone \n", { status: 404 }) });
    await expect(fetchMe()).rejects.toMatchObject({ message: "account gone", status: 404 });
    serve({ "/api/me": () => new Response("", { status: 500 }) });
    await expect(fetchMe()).rejects.toMatchObject({ message: "Request failed", status: 500 });
  });

  it("renames the account and returns the name the server kept", async () => {
    const fetch = serve({ "/api/me/username": () => json({ username: "maya_2" }) });
    await expect(updateUsername("maya 2")).resolves.toBe("maya_2");
    expect(fetch.mock.calls[0][1]?.method).toBe("PUT");
    expect(JSON.parse(String(bodyOf(fetch, "/api/me/username")))).toEqual({ username: "maya 2" });
  });

  it("reads the invite code", async () => {
    serve({ "/api/me/invite-code": () => json({ code: "ABC123" }) });
    await expect(fetchInviteCode()).resolves.toBe("ABC123");
  });

  it("reads and saves the sharing preferences, sending all three", async () => {
    const settings = { email_updates_enabled: true, analytics_enabled: false, error_reporting_enabled: true };
    const fetch = serve({ "/api/me/settings": (init) => (init?.method === "PUT" ? new Response(null, { status: 204 }) : json(settings)) });
    await expect(fetchAccountSettings()).resolves.toEqual(settings);
    await updateAccountSettings({ ...settings, extra: true } as typeof settings);
    const put = fetch.mock.calls.find(([, init]) => init?.method === "PUT")!;
    expect(JSON.parse(String(put[1]!.body))).toEqual(settings);
  });

  it("uploads a picture as PNG and versions its address", async () => {
    const fetch = serve({ "/api/me/avatar": () => new Response(null, { status: 204 }) });
    const png = new Blob(["png"], { type: "image/png" });
    await uploadAvatar(png);
    expect(new Headers(fetch.mock.calls[0][1]!.headers).get("Content-Type")).toBe("image/png");
    expect(fetch.mock.calls[0][1]!.body).toBe(png);
    expect(avatarUrl(3)).toBe("/api/me/avatar?v=3");
    expect(avatarUrl(undefined)).toBe("/api/me/avatar?v=0");
  });

  it("signs out on the server", async () => {
    const fetch = serve({ "/api/logout": () => new Response(null, { status: 204 }) });
    await logoutRequest();
    expect(fetch.mock.calls[0][1]?.method).toBe("POST");
  });

  it("schedules the account's deletion", async () => {
    const fetch = serve({ "/api/me/deletion": () => json({ status: "scheduled", scheduled_purge_at: "2026-12-30" }) });
    await expect(beginAccountDeletion("pw", "DELETE")).resolves.toEqual({ status: "scheduled", scheduled_purge_at: "2026-12-30" });
    expect(JSON.parse(String(bodyOf(fetch, "/api/me/deletion")))).toEqual({ password: "pw", confirmation: "DELETE" });
  });

  it("names the Spaces that block deletion", async () => {
    serve({ "/api/me/deletion": () => json({ spaces: [{ id: "s1", name: "Team" }] }, 409) });
    const error = await beginAccountDeletion("pw", "DELETE").catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(AccountDeletionBlockedError);
    expect((error as AccountDeletionBlockedError).spaces).toEqual([{ id: "s1", name: "Team" }]);
    expect((error as Error).name).toBe("AccountDeletionBlockedError");

    serve({ "/api/me/deletion": () => new Response("not json", { status: 409 }) });
    await expect(beginAccountDeletion("pw", "DELETE")).rejects.toMatchObject({ spaces: [] });
  });

  it("reports a refused deletion with the server's words", async () => {
    serve({ "/api/me/deletion": () => new Response("wrong password", { status: 403 }) });
    await expect(beginAccountDeletion("pw", "DELETE")).rejects.toMatchObject({ message: "wrong password", status: 403 });
    serve({ "/api/me/deletion": () => new Response("", { status: 500 }) });
    await expect(beginAccountDeletion("pw", "DELETE")).rejects.toMatchObject({ message: "Request failed" });
  });
});

describe("billing api", () => {
  const state = { subscribed: true, plan: "pro", cancel_at_period_end: false };

  it("asks billing with a fresh account proof", async () => {
    const fetch = serve({
      "/api/me/account-proof": () => json({ proof: "p1" }),
      [ACCOUNT_SUBSCRIPTION_URL]: () => json(state),
    });
    await expect(fetchSubscription()).resolves.toEqual(state);
    const body = bodyOf(fetch, ACCOUNT_SUBSCRIPTION_URL) as URLSearchParams;
    expect(body.get("proof")).toBe("p1");
  });

  it("uses a proof it was handed without asking for another", async () => {
    const fetch = serve({ [ACCOUNT_SUBSCRIPTION_URL]: () => json(state) });
    await fetchSubscriptionWithProof("given");
    expect(fetch).toHaveBeenCalledTimes(1);
    expect((bodyOf(fetch, ACCOUNT_SUBSCRIPTION_URL) as URLSearchParams).get("proof")).toBe("given");
  });

  it("cancels, resumes and changes plans", async () => {
    const fetch = serve({
      "/api/me/account-proof": () => json({ proof: "p" }),
      [`${ACCOUNT_SUBSCRIPTION_URL}/cancel`]: () => json({ ...state, cancel_at_period_end: true }),
      [`${ACCOUNT_SUBSCRIPTION_URL}/resume`]: () => json(state),
      [`${ACCOUNT_SUBSCRIPTION_URL}/plan`]: () => json({ ...state, plan: "plus" }),
    });
    await expect(changeSubscription("cancel")).resolves.toMatchObject({ cancel_at_period_end: true });
    await expect(changeSubscription("resume")).resolves.toMatchObject({ cancel_at_period_end: false });
    await expect(changePlan("plus_yearly")).resolves.toMatchObject({ plan: "plus" });
    expect((bodyOf(fetch, `${ACCOUNT_SUBSCRIPTION_URL}/plan`) as URLSearchParams).get("plan")).toBe("plus_yearly");
  });

  it("names a known refusal and calls anything else other", async () => {
    serve({ [ACCOUNT_SUBSCRIPTION_URL]: () => json({ code: "payment_past_due" }, 402) });
    await expect(fetchSubscriptionWithProof("p")).rejects.toMatchObject({ code: "payment_past_due" });
    serve({ [ACCOUNT_SUBSCRIPTION_URL]: () => json({ code: "invalid_plan" }, 400) });
    await expect(fetchSubscriptionWithProof("p")).rejects.toMatchObject({ code: "invalid_plan" });
    serve({ [ACCOUNT_SUBSCRIPTION_URL]: () => json({ code: "teapot" }, 418) });
    await expect(fetchSubscriptionWithProof("p")).rejects.toMatchObject({ code: "other" });
    serve({ [ACCOUNT_SUBSCRIPTION_URL]: () => json({}, 500) });
    await expect(fetchSubscriptionWithProof("p")).rejects.toMatchObject({ code: "other" });
    serve({ [ACCOUNT_SUBSCRIPTION_URL]: () => new Response("<html>", { status: 502 }) });
    const error = await fetchSubscriptionWithProof("p").catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(PlanChangeRefused);
    expect((error as PlanChangeRefused).code).toBe("other");
  });

  it("refuses when the account proof can't be had", async () => {
    serve({ "/api/me/account-proof": () => new Response(null, { status: 403 }) });
    await expect(fetchAccountProof()).rejects.toThrow("proof refused");
  });

  it("posts a proof to billing as a real form", () => {
    const submit = vi.spyOn(HTMLFormElement.prototype, "submit").mockImplementation(() => {});
    postProofForm("https://billing.example/checkout", "the-proof", { plan: "pro" });
    const form = document.body.querySelector<HTMLFormElement>("form[action='https://billing.example/checkout']")!;
    expect(form.method).toBe("post");
    expect(Object.fromEntries(new FormData(form))).toEqual({ plan: "pro", proof: "the-proof" });
    expect(submit).toHaveBeenCalledOnce();
    form.remove();
  });
});

describe("auth api", () => {
  it("signs in and names the user", async () => {
    const fetch = serve({ "/api/login": () => json({ user_id: "u1", username: "maya", email: "m@x.dev" }) });
    await expect(signInRequest("m@x.dev", "pw")).resolves.toEqual({ id: "u1", name: "maya", email: "m@x.dev" });
    expect(JSON.parse(String(bodyOf(fetch, "/api/login")))).toEqual({ email: "m@x.dev", password: "pw" });
  });

  it("carries the server's message, code and proof on a refusal", async () => {
    serve({ "/api/login": () => json({ message: "Suspended", code: "account_suspended", proof: "p" }, 403) });
    const error = (await signInRequest("a", "b").catch((caught: unknown) => caught)) as AuthRequestError;
    expect(error).toBeInstanceOf(AuthRequestError);
    expect([error.message, error.code, error.proof]).toEqual(["Suspended", "account_suspended", "p"]);
  });

  it("falls back to a plain message for text or empty refusals", async () => {
    serve({ "/api/login": () => new Response("  Too many tries  ", { status: 429 }) });
    await expect(signInRequest("a", "b")).rejects.toMatchObject({ message: "Too many tries", code: undefined });
    serve({ "/api/login": () => new Response("", { status: 500 }) });
    await expect(signInRequest("a", "b")).rejects.toThrow("Something went wrong");
    serve({ "/api/login": () => json({ code: "x" }, 400) });
    await expect(signInRequest("a", "b")).rejects.toMatchObject({ message: "Something went wrong", code: "x" });
  });

  it("registers, noting when the email must be confirmed first", async () => {
    serve({ "/api/register": () => json({ status: "confirm_email" }) });
    await expect(registerRequest("maya", "m@x.dev", "pw")).resolves.toEqual({ confirmEmail: true });
    serve({ "/api/register": () => json({}) });
    await expect(registerRequest("maya", "m@x.dev", "pw")).resolves.toEqual({ confirmEmail: false });
  });

  it("confirms an email and redeems an app hand-off", async () => {
    const fetch = serve({
      "/api/auth/confirm-email/sign-in": () => json({}),
      "/api/auth/web-handoff": () => json({}),
    });
    await confirmEmailSignIn("tok", "pw");
    await redeemWebHandoff("code-1");
    expect(JSON.parse(String(bodyOf(fetch, "/api/auth/confirm-email/sign-in")))).toEqual({ token: "tok", password: "pw" });
    expect(JSON.parse(String(bodyOf(fetch, "/api/auth/web-handoff")))).toEqual({ code: "code-1" });
  });

  it("remembers a Google sign-in across the trip to Google and finishes it once", async () => {
    const fetch = serve({
      "/api/auth/google": () => json({ url: "https://accounts.example/o", flow_token: "flow-1" }),
      "/api/auth/google/complete": () => json({}),
    });
    await beginGoogleSignIn("/pricing");
    expect(JSON.parse(sessionStorage.getItem("misty.google-sign-in")!)).toEqual({ token: "flow-1", returnTo: "/pricing" });

    await expect(completeGoogleSignIn("done-code")).resolves.toBe("/pricing");
    expect(JSON.parse(String(bodyOf(fetch, "/api/auth/google/complete")))).toEqual({
      flow_token: "flow-1",
      completion_code: "done-code",
    });
    await expect(completeGoogleSignIn("again")).rejects.toThrow("This Google sign-in has expired. Try again.");
  });

  it("explains why Google sign-in was refused", () => {
    expect(googleSignInErrorMessage("access_denied")).toBe("Google sign-in was cancelled.");
    expect(googleSignInErrorMessage("registration_closed")).toBe("This server isn't taking new accounts.");
    expect(googleSignInErrorMessage("unheard_of")).toBe("Could not sign in with Google.");
  });
});

describe("small helpers", () => {
  it("reads an avatar outline only when it is a hex color", () => {
    expect(avatarOutline({ outline: "#a1B2c3" })).toBe("#a1B2c3");
    expect(avatarOutline({ outline: "red" })).toBeUndefined();
    expect(avatarOutline({ outline: 3 })).toBeUndefined();
    expect(avatarOutline("#a1b2c3")).toBeUndefined();
    expect(avatarOutline(null)).toBeUndefined();
  });

  it("makes initials from a name", () => {
    expect(toInitials("maya lin")).toBe("ML");
    expect(toInitials("ada byron lovelace")).toBe("AB");
    expect(toInitials("sam")).toBe("S");
  });

  it("patches the stored account only when there is one", () => {
    const store = useUserStore.getState();
    store.clear();
    store.patchMe({ username: "nobody" });
    expect(useUserStore.getState().me).toBeNull();
    store.setMe({ id: "u", username: "a", email: "e", provider: "misty", created_at: "" });
    store.patchMe({ username: "b" });
    expect(useUserStore.getState().me?.username).toBe("b");
    store.setLoading(true);
    store.setError(true);
    expect(useUserStore.getState()).toMatchObject({ loading: true, error: true });
    store.clear();
  });
});
