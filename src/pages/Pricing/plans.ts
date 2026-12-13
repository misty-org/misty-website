export type PlanId = "free" | "plus" | "pro";
export type PaidPlanId = Exclude<PlanId, "free">;
export type CheckoutPlan = PaidPlanId | `${PaidPlanId}_yearly`;

export const plans = {
  free: { name: "Free", storage: "5 GB" },
  plus: { name: "Plus", monthly: 8, yearly: 80, storage: "50 GB" },
  pro: { name: "Pro", monthly: 20, yearly: 200, storage: "500 GB" },
} as const;

export const freeCalls = { hours: 10, quality: "720p" } as const;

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
  const { storage } = plans[plan];
  return plan === "free" ? `${storage} of storage` : `${storage} of storage and unlimited calls`;
}

export const taglines = {
  free: "Misty Cloud or your own server.",
  plus: "More storage and unlimited calls.",
  pro: "The most storage.",
} as const;

export const includes = {
  free: [
    "Every feature",
    "Works with Claude Code, Codex, Antigravity and more",
    `${plans.free.storage} on Misty Cloud`,
    `Calls at ${freeCalls.quality}, ${freeCalls.hours} hours a month`,
    "Unlimited spaces",
  ],
  plus: ["Everything in Free", `${plans.plus.storage} of storage`, "Unlimited calls"],
  pro: ["Everything in Plus", `${plans.pro.storage} of storage`],
} as const;

export const pricingQuestions: { question: string; answer: string }[] = [
  {
    question: "How do the plans differ?",
    answer: `In storage and calls. Free has ${plans.free.storage} and calls at ${freeCalls.quality} for ${freeCalls.hours} hours a month. Plus has ${plans.plus.storage} and Pro ${plans.pro.storage}, each with unlimited calls. No plan limits how many people or agents a space holds, how many spaces you have, your devices or the size of a file.`,
  },
  {
    question: "What is Hub?",
    answer:
      "Hub is a space's orchestrator: you ask it for something and it hands the work to the space's agents. It runs on your own engine, so it is part of every plan. To bring it into calls, your space adds its own ElevenLabs key.",
  },
  {
    question: "Can I change plans?",
    answer:
      "Yes. Move between Plus and Pro, or between monthly and yearly, in your account settings. The change happens right away, and what's left of the period you paid for counts toward it.",
  },
  {
    question: "What happens if my plan ends?",
    answer:
      "Nothing is deleted. Your account goes back to Free and keeps everything. Anything over Free's storage stays where it is and opens as before; you just can't add more until it's under again.",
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
