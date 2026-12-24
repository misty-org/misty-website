export interface MarketingCopy {
  pricing: { title: string };
  auth: {
    registerTitle: string;
  };
  metadata: Record<string, string>;
}

export const marketingCopy: MarketingCopy = {
  pricing: {
    title: "Pricing",
  },
  auth: {
    registerTitle: "Create an account",
  },
  metadata: {
    home: "Work with your own AI agents and the people around you in one app, with shared chat, calls, tasks and documents.",
    pricing:
      "Misty is free with every feature, on Misty Cloud or a server you run yourself. Plus and Pro add more storage, unlimited HD calls and more shared Spaces, from $9 a month.",
    docs:
      "How Misty works, how to run your own Misty server, how to connect the app, and which models you can use.",
    download:
      "Download the latest Misty release for macOS and Windows.",
    blog: "Notes on building Misty: what I’m making, what changed my mind, and what’s next.",
    changelog:
      "Every Misty release and the changes that shipped with it, newest first.",
    roadmap:
      "What’s available in the Misty beta today, what’s in pilot, and what’s still planned.",
  },
};
