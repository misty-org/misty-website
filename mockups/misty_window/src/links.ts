import paths from "../../../src/components/brand/socialMarks.json";

// The same links the live site has, without pricing.
export const SOCIALS: { name: string; path: string; href?: string }[] = [
  { name: "GitHub", path: paths.GithubMark, href: "https://github.com/misty-org/misty" },
  { name: "X.com", path: paths.XMark },
  { name: "Discord", path: paths.DiscordMark, href: "https://discord.gg/B5WgSw6uX" },
  { name: "YouTube", path: paths.YoutubeMark },
  { name: "Instagram", path: paths.InstagramMark },
];
export const APPLE = paths.AppleMark;
export const WINDOWS = paths.WindowsMark;

export const FEATURES = [
  { title: "Work with agents", links: [["agents", "Agents, side by side"], ["changes", "Editor"], ["browser", "Browser"], ["bots", "Bots"], ["buddy", "Buddy"]] },
  { title: "Work with people", links: [["talk", "Channels and calls"], ["pages", "Docs, sheets and slides"], ["pages", "Whiteboards"], ["ship", "Tasks and reviews"]] },
  { title: "Work from anywhere", links: [["files", "Files and cloud drives"], ["phone", "Phone"], ["yours", "Privacy and control"], ["everything", "Everything in Misty"]] },
] as const;

export const RESOURCES: [string, string?][] = [["Docs", "#docs"], ["Self-hosting", "#docs-self-hosting"], ["Blog"], ["Changelog"], ["Roadmap"]];
