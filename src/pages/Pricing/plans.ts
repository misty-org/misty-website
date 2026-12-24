export type PlanId = "free" | "plus" | "pro";
export type PaidPlanId = Exclude<PlanId, "free">;
export type CheckoutPlan = PaidPlanId | `${PaidPlanId}_yearly`;

export const plans = {
  free: { name: "Free", storage: "2 GB", sharedSpaces: 1, spaceMembers: 5 },
  plus: { name: "Plus", monthly: 8, yearly: 80, storage: "100 GB", sharedSpaces: 5 },
  pro: { name: "Pro", monthly: 20, yearly: 200, storage: "500 GB", sharedSpaces: null },
} as const;

export const freeCalls = { hours: 5, quality: "720p" } as const;

export const paidPlans: readonly PaidPlanId[] = ["plus", "pro"];

export const checkoutPlans: readonly CheckoutPlan[] = paidPlans.flatMap((plan) => [
  plan,
  `${plan}_yearly` as const,
]);

export function isPaidPlan(value: string | null | undefined): value is PaidPlanId {
  return paidPlans.includes(value as PaidPlanId);
}

export function isCheckoutPlan(value: string | null): value is CheckoutPlan {
  return checkoutPlans.includes(value as CheckoutPlan);
}

export function checkoutPlan(plan: PaidPlanId, yearly: boolean): CheckoutPlan {
  return yearly ? `${plan}_yearly` : plan;
}

export function choiceOf(choice: CheckoutPlan): { plan: PaidPlanId; yearly: boolean } {
  const yearly = choice.endsWith("_yearly");
  return { plan: (yearly ? choice.slice(0, -"_yearly".length) : choice) as PaidPlanId, yearly };
}

export function yearlySaving(monthly: number, yearly: number): number {
  return Math.round((1 - yearly / (monthly * 12)) * 100);
}

export function includesLine(plan: PlanId): string {
  switch (plan) {
    case "free":
      return `${plans.free.storage} of storage, ${freeCalls.hours} hours of ${freeCalls.quality} calls a month, and ${plans.free.sharedSpaces} shared Space`;
    case "plus":
      return `${plans.plus.storage} of storage, unlimited HD calls, and up to ${plans.plus.sharedSpaces} shared Spaces`;
    case "pro":
      return `${plans.pro.storage} of storage, unlimited HD calls, and unlimited shared Spaces`;
  }
}

export const taglines = {
  free: "Misty Cloud or your own server.",
  plus: "More storage, unlimited HD calls and up to 5 shared Spaces.",
  pro: "The most storage and unlimited shared Spaces.",
} as const;

export const includes = {
  free: [
    "Every Misty feature",
    "Works with Claude Code, Codex, Antigravity and more",
    `${plans.free.storage} on Misty Cloud`,
    `Calls at ${freeCalls.quality}, ${freeCalls.hours} hours a month`,
    `${plans.free.sharedSpaces} shared Space (up to ${plans.free.spaceMembers} members)`,
    "Unlimited devices and joinable Spaces",
  ],
  plus: [
    "Everything in Free",
    `${plans.plus.storage} of storage`,
    "Unlimited HD calls",
    `Up to ${plans.plus.sharedSpaces} shared Spaces (unlimited members up to server cap)`,
  ],
  pro: [
    "Everything in Plus",
    `${plans.pro.storage} of storage`,
    "Unlimited HD calls",
    "Unlimited shared Spaces",
  ],
} as const;

export const pricingQuestions: { question: string; answer: string }[] = [
  {
    question: "How do the plans differ?",
    answer: `In storage, calls and shared Spaces you own. Free includes ${plans.free.storage} of storage, ${freeCalls.hours} hours a month of ${freeCalls.quality} calls, and ${plans.free.sharedSpaces} shared Space with up to ${plans.free.spaceMembers} members. Plus includes ${plans.plus.storage} of storage, unlimited HD calls, and up to ${plans.plus.sharedSpaces} shared Spaces (unlimited members up to the server cap). Pro includes ${plans.pro.storage} of storage, unlimited HD calls, and unlimited shared Spaces. Joining other people's Spaces, your devices, local agents, and self-hosting have no plan limits.`,
  },
  {
    question: "Can I change plans?",
    answer:
      "Yes. Move between Plus and Pro, or between monthly and yearly, in your account settings. The change happens right away, and what's left of the period you paid for counts toward it.",
  },
  {
    question: "What happens if my plan ends?",
    answer:
      "Nothing is deleted. Your account goes back to Free and keeps everything. Existing files, shared Spaces and members stay where they are and work as before; you just can't add more past Free's limits until you're back under them.",
  },
  {
    question: "Do you charge for agents?",
    answer:
      "No. Your agents run on your own engines, such as Claude Code or Codex, under your own plans with their makers, so Misty never charges for them.",
  },
  {
    question: "Is self-hosted Misty limited?",
    answer:
      "No. Misty is free and open source, and a server you run has every feature with no plan limits.",
  },
  {
    question: "What do I need to host my own server?",
    answer:
      "A VPS or other always-on computer to run the server, a domain you own on Cloudflare, and Cloudflare and Google accounts. Misty only connects to https domains, so plain http, IP addresses and localhost won't work. The domain and any hosting are yours to pay for.",
  },
];
