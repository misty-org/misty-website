import type { BillingRefusalCode } from "./api";

export const failed = "That didn't work. Try again in a few minutes.";

export const refusalMessages: Record<BillingRefusalCode, string> = {
  payment_needed:
    "Your card didn't go through, so nothing changed. Update your card under Manage, then try again.",
  payment_past_due: "Your last payment failed. Update your card under Manage, then try again.",
  not_subscribed: "That subscription has ended. Start a new one instead.",
  invalid_plan: "That plan isn't available. Pick another one.",
  other: failed,
};

export function longDate(value?: string) {
  if (!value) return "";
  return new Date(value).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function dollars(cents: number): string {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
}

export function callHours(seconds: number): string {
  return String(Math.round((seconds / 3600) * 10) / 10);
}
