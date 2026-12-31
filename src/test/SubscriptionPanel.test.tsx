import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, expect, it, vi } from "vitest";

import { SubscriptionPanel } from "@/pages/AccountSettings/panels/SubscriptionPanel";

vi.mock("@misty-ui/desktop", async (original) => {
  const ui = await original<typeof import("@misty-ui/desktop")>();
  return {
    ...ui,
    OptionSelect: ({
      options,
      value,
      onValueChange,
      disabled,
      "aria-label": label,
    }: {
      options: readonly { value: string; label: string }[];
      value: string;
      onValueChange: (value: string) => void;
      disabled?: boolean;
      "aria-label"?: string;
    }) => (
      <div role="group" aria-label={label}>
        {options.map((option) => (
          <ui.Button
            key={option.value}
            aria-pressed={option.value === value}
            disabled={disabled}
            onClick={() => onValueChange(option.value)}
          >
            {option.label}
          </ui.Button>
        ))}
      </div>
    ),
  };
});

const active = {
  subscribed: true,
  plan: "pro",
  interval: "month",
  status: "active",
  current_period_end: "2026-12-03T12:00:00Z",
  cancel_at_period_end: false,
  usage: { call_seconds: 0 },
};

const onClose = vi.fn();

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status });
}

function stubBilling(...answers: Response[]) {
  const calls: string[] = [];
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith("/me/account-proof")) return Promise.resolve(json({ proof: "proof" }));
      calls.push(url);
      return Promise.resolve(answers.shift() ?? json({}, 500));
    }),
  );
  render(
    <MemoryRouter>
      <SubscriptionPanel onClose={onClose} />
    </MemoryRouter>,
  );
  return calls;
}

afterEach(() => {
  cleanup();
  onClose.mockClear();
  vi.unstubAllGlobals();
});

it("shows Free to someone without a subscription, with plans to choose and nothing to cancel", async () => {
  stubBilling(
    json({
      subscribed: false,
      plan: "free",
      cancel_at_period_end: false,
      usage: { call_seconds: 5400 },
    }),
  );
  const link = await screen.findByRole("link", { name: "See plans" });
  expect(link).toHaveAttribute("href", "/pricing");
  expect(screen.getByText("Free")).toBeInTheDocument();
  expect(
    screen.getByText("2 GB of storage, 5 hours of 720p calls a month, and 1 shared Space"),
  ).toBeInTheDocument();
  expect(screen.getByText("1.5 of 5 hours")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Cancel" })).toBeNull();

  fireEvent.click(link);
  expect(onClose).toHaveBeenCalledOnce();
});

it("cancels only after confirming, then offers to keep it", async () => {
  const calls = stubBilling(json(active), json({ ...active, cancel_at_period_end: true }), json(active));
  expect(await screen.findByText("Renews on")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
  const dialog = await screen.findByRole("alertdialog");
  expect(calls).toHaveLength(1);
  fireEvent.click(within(dialog).getByRole("button", { name: "Cancel subscription" }));

  expect(await screen.findByText("Ends on")).toBeInTheDocument();
  expect(calls[1]).toMatch(/\/account\/subscription\/cancel$/);

  fireEvent.click(screen.getByRole("button", { name: "Keep subscription" }));
  expect(await screen.findByText("Renews on")).toBeInTheDocument();
  expect(calls[2]).toMatch(/\/account\/subscription\/resume$/);
});

it("says so when a change fails and keeps the current state", async () => {
  stubBilling(json(active), json({}, 503));
  fireEvent.click(await screen.findByRole("button", { name: "Cancel" }));
  fireEvent.click(
    within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Cancel subscription" }),
  );
  expect(await screen.findByRole("alert")).toHaveTextContent("didn't work");
  expect(screen.getByText("Renews on")).toBeInTheDocument();
});

it("offers a retry when billing can't be reached", async () => {
  stubBilling(json({}, 503), json(active));
  fireEvent.click(await screen.findByRole("button", { name: /try again|retry/i }));
  expect(await screen.findByText("Renews on")).toBeInTheDocument();
});

it("moves Plus to Pro yearly after confirming, posting the plan", async () => {
  const bodies: string[] = [];
  const calls: string[] = [];
  const answers = [json({ ...active, plan: "plus" }), json({ ...active, plan: "pro", interval: "year" })];
  vi.stubGlobal(
    "fetch",
    vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      if (url.endsWith("/me/account-proof")) return Promise.resolve(json({ proof: "proof" }));
      calls.push(url);
      bodies.push(String(init?.body ?? ""));
      return Promise.resolve(answers.shift() ?? json({}, 500));
    }),
  );
  render(
    <MemoryRouter>
      <SubscriptionPanel onClose={onClose} />
    </MemoryRouter>,
  );
  expect(await screen.findByText("Plus, monthly")).toBeInTheDocument();
  expect(screen.getByText("$8 a month")).toBeInTheDocument();
  expect(
    screen.getByText("100 GB of storage, unlimited HD calls, and up to 5 shared Spaces"),
  ).toBeInTheDocument();
  const choices = screen.getByRole("group", { name: "Change plan" });
  fireEvent.click(within(choices).getByRole("button", { name: "Pro, $200 a year" }));
  const dialog = await screen.findByRole("alertdialog");
  expect(calls).toHaveLength(1);
  expect(dialog).toHaveTextContent(
    "500 GB of storage, unlimited HD calls, and unlimited shared Spaces",
  );
  fireEvent.click(within(dialog).getByRole("button", { name: "Switch plan" }));
  expect(await screen.findByText("Pro, yearly")).toBeInTheDocument();
  expect(screen.getByText("$200 a year")).toBeInTheDocument();
  expect(calls[1]).toMatch(/\/account\/subscription\/plan$/);
  expect(new URLSearchParams(bodies[1]).get("plan")).toBe("pro_yearly");
});

it("does nothing when the current plan is picked again", async () => {
  const calls = stubBilling(json(active));
  const choices = await screen.findByRole("group", { name: "Change plan" });
  fireEvent.click(within(choices).getByRole("button", { name: "Pro, $20 a month" }));
  expect(screen.queryByRole("alertdialog")).toBeNull();
  expect(calls).toHaveLength(1);
});

it("keeps the plan and says why when the card declines a switch", async () => {
  stubBilling(json(active), json({ code: "payment_needed" }, 402));
  const choices = await screen.findByRole("group", { name: "Change plan" });
  fireEvent.click(within(choices).getByRole("button", { name: "Pro, $200 a year" }));
  fireEvent.click(within(await screen.findByRole("alertdialog")).getByRole("button", { name: "Switch plan" }));
  expect(await screen.findByRole("alert")).toHaveTextContent("card didn't go through");
  expect(screen.getByText("$20 a month")).toBeInTheDocument();
});

it("says a cancelled Pro goes back to Free, not deleted", async () => {
  stubBilling(json(active));
  fireEvent.click(await screen.findByRole("button", { name: "Cancel" }));
  const dialog = await screen.findByRole("alertdialog");
  expect(dialog).toHaveTextContent("You keep Pro until");
  expect(dialog).toHaveTextContent("moves to Free");
  expect(dialog).toHaveTextContent("2 GB of storage");
  expect(dialog).toHaveTextContent("5 hours a month");
  expect(dialog).toHaveTextContent("1 shared Space");
  expect(dialog).toHaveTextContent("Nothing is deleted");
});

it("offers every plan to switch between, and says a smaller one deletes nothing", async () => {
  stubBilling(json(active));
  const choices = await screen.findByRole("group", { name: "Change plan" });
  expect(within(choices).getAllByRole("button").map((button) => button.textContent)).toEqual([
    "Plus, $8 a month",
    "Plus, $80 a year",
    "Pro, $20 a month",
    "Pro, $200 a year",
  ]);
  fireEvent.click(within(choices).getByRole("button", { name: "Plus, $8 a month" }));
  const dialog = await screen.findByRole("alertdialog");
  expect(dialog).toHaveTextContent(
    "You move to Plus, with 100 GB of storage, unlimited HD calls, and up to 5 shared Spaces, right away",
  );
  expect(dialog).toHaveTextContent("100 GB or 5 shared Spaces");
  expect(dialog).toHaveTextContent("Nothing is deleted");
});

it("shows paid plan storage and unlimited calls without a call-limit meter", async () => {
  stubBilling(json({ ...active, plan: "plus" }));
  expect(
    await screen.findByText("100 GB of storage, unlimited HD calls, and up to 5 shared Spaces"),
  ).toBeInTheDocument();
  expect(screen.queryByText("Calls this month")).toBeNull();
});

it("keeps Free plan controls when call usage is omitted", async () => {
  stubBilling(
    json({
      subscribed: false,
      plan: "free",
      cancel_at_period_end: false,
      usage: null,
    }),
  );
  expect(await screen.findByRole("link", { name: "See plans" })).toBeInTheDocument();
  expect(screen.queryByText("Calls this month")).toBeNull();
});
