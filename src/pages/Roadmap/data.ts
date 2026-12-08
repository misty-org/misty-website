type PhaseStatus = "available" | "pilot" | "development";

interface RoadmapItem {
  title: string;
  description: string;
}

interface RoadmapPhase {
  label: string;
  status: PhaseStatus;
  items: RoadmapItem[];
}

export const phases: RoadmapPhase[] = [
  {
    label: "Available in beta",
    status: "available",
    items: [
      {
        title: "Shared spaces",
        description: "Create a space and manage members.",
      },
      {
        title: "Space chat",
        description: "Text channels, voice channels and private categories.",
      },
      {
        title: "Projects",
        description: "Members, tasks, agents, memory and artifacts.",
      },
      {
        title: "Artifacts",
        description: "A project's shared files, with every version kept.",
      },
      {
        title: "Public desktop builds",
        description: "Apple Silicon macOS and Windows x64.",
      },
    ],
  },
  {
    label: "Limited pilot",
    status: "pilot",
    items: [
      {
        title: "Space-scoped agents",
        description: "Limited beta; availability varies.",
      },
      {
        title: "Open-source apps",
        description: "From Misty's reviewed registry, edited together live.",
      },
      {
        title: "Slack and Notion connections",
        description: "Not generally available.",
      },
      {
        title: "Discord connection",
        description: "Not available yet.",
      },
    ],
  },
  {
    label: "In development",
    status: "development",
    items: [
      {
        title: "Tablet builds",
        description: "No public build yet.",
      },
      {
        title: "Broader integration access",
        description: "Self-service setup and hardening.",
      },
      {
        title: "Beta reliability",
        description: "Accounts, providers, and packaging.",
      },
    ],
  },
];
