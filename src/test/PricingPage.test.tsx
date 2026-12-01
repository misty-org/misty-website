import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, useLocation } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/api_base", () => ({ apiBase: "/api" }));

const auth = vi.hoisted(() => ({
  user: null as { id: string; name: string; email: string } | null,
  sessionReady: true,
}));
const postProofForm = vi.hoisted(() => vi.fn());

vi.mock("@/AuthContext", () => ({ useAuth: () => auth }));
vi.mock("@/lib/account_proof", async (original) => ({
  ...(await original<typeof import("@/lib/account_proof")>()),
  postProofForm,
}));

import Pricing from "@/pages/Pricing";
import { planName, yearlySaving } from "@/pages/Pricing/plans";
import { ACCOUNT_SUBSCRIPTION_URL, CLOUD_CHECKOUT_URL } from "@/lib/site";

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

function serve({ subscription = json({ subscribed: false, cancel_at_period_end: false }), proof = json({ proof: "proof-1" }) } = {}) {
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL) => {
      const url = String(input);
      if (url === "/api/me/account-proof") return Promise.resolve(proof.clone());
      if (url === ACCOUNT_SUBSCRIPTION_URL) return Promise.resolve(subscription.clone());
      return Promise.resolve(json({}, 404));
    }),
  );
}

function Where() {
  const location = useLocation();
  return (
    <p>
      At {location.pathname} from {(location.state as { from?: string } | null)?.from ?? "nowhere"}
    </p>
  );
}

function renderPricing(path = "/pricing") {
  const router = createMemoryRouter(
    [
      { path: "/pricing", element: <Pricing /> },
      { path: "*", element: <Where /> },
    ],
    { initialEntries: [path] },
  );
  render(<RouterProvider router={router} />);
  return router;
}

function plan(name: string) {
  return screen.getByRole("region", { name });
}

beforeEach(() => {
  auth.user = null;
  auth.sessionReady = true;
  postProofForm.mockReset();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("plans", () => {
  it("names a plan and works out the yearly saving", () => {
    expect(planName("pro")).toBe("Pro");
    expect(planName("max")).toBe("Max");
    expect(planName("free")).toBe("Free");
    expect(planName(undefined)).toBe("Free");
    expect(yearlySaving(10, 100)).toBe(17);
  });
});

describe("the pricing page", () => {
  it("sends a signed-out visitor to sign in before checkout, remembering the plan", async () => {
    serve();
    renderPricing();
    expect(within(plan("Free")).getByRole("link", { name: "Download Misty" })).toHaveAttribute("href", "/download");
    expect(within(plan("Pro")).getByText("$10")).toBeInTheDocument();
    fireEvent.click(within(plan("Pro")).getByRole("button", { name: "Get Pro" }));
    expect(await screen.findByText("At /signin from /pricing?checkout=pro")).toBeInTheDocument();
  });

  it("switches to yearly prices and checks out the yearly plan", async () => {
    serve();
    renderPricing();
    fireEvent.click(screen.getByRole("radio", { name: /Yearly/ }));
    expect(within(plan("Max")).getByText("$200")).toBeInTheDocument();
    expect(within(plan("Max")).getByText("/year plus tax")).toBeInTheDocument();
    fireEvent.click(within(plan("Max")).getByRole("button", { name: "Get Max" }));
    expect(await screen.findByText("At /signin from /pricing?checkout=max_yearly")).toBeInTheDocument();
  });

  it("holds the plan buttons until the session is known", () => {
    auth.sessionReady = false;
    serve();
    renderPricing();
    expect(within(plan("Pro")).queryByRole("button", { name: "Get Pro" })).not.toBeInTheDocument();
  });

  it("starts checkout for a signed-in account on Free", async () => {
    auth.user = { id: "u1", name: "maya", email: "m@x.dev" };
    serve();
    renderPricing();
    fireEvent.click(await within(plan("Pro")).findByRole("button", { name: "Get Pro" }));
    await waitFor(() => expect(postProofForm).toHaveBeenCalledWith(CLOUD_CHECKOUT_URL, "proof-1", { plan: "pro" }));
    expect(within(plan("Max")).getByRole("button", { name: "Get Max" })).toBeDisabled();
  });

  it("treats an account billing can't answer for as Free", async () => {
    auth.user = { id: "u1", name: "maya", email: "m@x.dev" };
    serve({ subscription: json({}, 500) });
    renderPricing();
    expect(await within(plan("Max")).findByRole("button", { name: "Get Max" })).toBeEnabled();
  });

  it("says when checkout can't start, under the plan that was picked", async () => {
    auth.user = { id: "u1", name: "maya", email: "m@x.dev" };
    serve({ proof: json({}, 403) });
    renderPricing();
    fireEvent.click(await within(plan("Max")).findByRole("button", { name: "Get Max" }));
    expect(await within(plan("Max")).findByRole("alert")).toHaveTextContent(
      "Checkout is unavailable right now. Try again in a few minutes.",
    );
    expect(within(plan("Pro")).queryByRole("alert")).not.toBeInTheDocument();
    expect(within(plan("Max")).getByRole("button", { name: "Get Max" })).toBeEnabled();
  });

  it("sends a subscriber to manage their plan instead of checking out again", async () => {
    auth.user = { id: "u1", name: "maya", email: "m@x.dev" };
    serve({ subscription: json({ subscribed: true, plan: "pro", cancel_at_period_end: false }) });
    renderPricing();
    expect(await within(plan("Pro")).findByRole("link", { name: "Manage subscription" })).toHaveAttribute(
      "href",
      "/settings/subscription",
    );
    expect(within(plan("Max")).getByRole("link", { name: "Switch to Max" })).toBeInTheDocument();
  });

  it("answers questions about plans and billing", () => {
    serve();
    renderPricing();
    fireEvent.click(screen.getByRole("button", { name: "How does billing work?" }));
    expect(screen.getByRole("link", { name: "your account settings" })).toHaveAttribute("href", "/settings/subscription");
    expect(screen.getByRole("link", { name: "support@mistysys.com" })).toHaveAttribute("href", "mailto:support@mistysys.com");
  });
});

describe("coming back to checkout after signing in", () => {
  it("asks a signed-out visitor to sign in first", async () => {
    serve();
    renderPricing("/pricing?checkout=pro");
    expect(await screen.findByText("At /signin from /pricing?checkout=pro")).toBeInTheDocument();
  });

  it("goes straight on to checkout for an account on Free", async () => {
    auth.user = { id: "u1", name: "maya", email: "m@x.dev" };
    serve();
    renderPricing("/pricing?checkout=max_yearly");
    await waitFor(() => expect(postProofForm).toHaveBeenCalledWith(CLOUD_CHECKOUT_URL, "proof-1", { plan: "max_yearly" }));
    expect(postProofForm).toHaveBeenCalledTimes(1);
  });

  it("sends a subscriber to their subscription settings", async () => {
    auth.user = { id: "u1", name: "maya", email: "m@x.dev" };
    serve({ subscription: json({ subscribed: true, plan: "max", cancel_at_period_end: false }) });
    renderPricing("/pricing?checkout=pro");
    expect(await screen.findByText("At /settings/subscription from nowhere")).toBeInTheDocument();
    expect(postProofForm).not.toHaveBeenCalled();
  });

  it("ignores a plan it doesn't know", async () => {
    auth.user = { id: "u1", name: "maya", email: "m@x.dev" };
    serve();
    renderPricing("/pricing?checkout=gold");
    await within(plan("Pro")).findByRole("button", { name: "Get Pro" });
    expect(postProofForm).not.toHaveBeenCalled();
  });
});
