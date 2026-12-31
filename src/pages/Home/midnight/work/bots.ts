import type { BotSpriteVariant } from "@misty-ui/desktop";

/** Only agents a Bot can start in the app today. */
export const ENGINES = {
  claude: "Claude Code", codex: "Codex", grok: "Grok",
} as const;
export type Engine = keyof typeof ENGINES;

/** One Bot for the template, with made-up work. To show another, add it here: the sidebar and the chat fill themselves in. */
export interface DemoBot {
  name: string;
  look: BotSpriteVariant["id"];
  device: string;
  /** When its schedule started it, as its message says. */
  time: string;
  says: string;
  /** The three tasks it hands out, each with the agent that takes it and how many steps that lasts. */
  tasks: readonly (readonly [engine: Engine, title: string, steps: number])[];
  done: string;
  needs: string;
}

export const BOTS: readonly DemoBot[] = [
  { name: "Researcher", look: "violet-squircle", device: "Home computer", time: "8:00 AM", says: "Time for the weekly price check. I split it between three agents.",
    tasks: [["claude", "Read 12 rival shops", 5], ["codex", "Compare their prices", 6], ["grok", "Collect new reviews", 3]],
    done: "Three shops raised their prices. Ours are now the lowest for mugs.", needs: "Read the price report" },
  { name: "Marketing", look: "pink-gumdrop", device: "Laptop", time: "9:00 AM", says: "The new mugs launch on Friday. I gave each part to an agent.",
    tasks: [["claude", "Write the launch post", 4], ["codex", "Update the home page", 6], ["grok", "Resize 40 photos", 3]],
    done: "The post, the home page and the photos are ready for Friday.", needs: "Check the launch post" },
  { name: "Support", look: "teal-squircle", device: "Home computer", time: "10:00 AM", says: "18 new questions came in. Three agents are on them.",
    tasks: [["grok", "Sort them by topic", 2], ["codex", "Fix the coupon error", 6], ["claude", "Draft 18 replies", 5]],
    done: "The coupon works again, and all 18 replies are written.", needs: "Check 18 replies" },
  { name: "Developer", look: "blue-pillow", device: "Server", time: "2:00 AM", says: "Last night’s tests found 3 bugs. I gave one to each agent.",
    tasks: [["codex", "Fix the cart total", 4], ["claude", "Fix the slow search", 6], ["grok", "Fix the menu on phones", 5]],
    done: "All 3 bugs are fixed and the tests pass.", needs: "Review 3 fixes" },
  { name: "Translator", look: "orange-orb", device: "Home computer", time: "11:00 AM", says: "6 pages changed today. I’m updating them in three languages.",
    tasks: [["claude", "Translate to Spanish", 4], ["codex", "Translate to French", 5], ["grok", "Translate to Japanese", 6]],
    done: "All 6 pages now match in Spanish, French and Japanese.", needs: "Publish the new pages" },
  { name: "Tester", look: "slate-drop", device: "Laptop", time: "1:00 PM", says: "There’s a new checkout. I asked three agents to try to break it.",
    tasks: [["grok", "Buy a mug on a phone", 3], ["claude", "Try every discount code", 6], ["codex", "Pay with an expired card", 4]],
    done: "Checkout works on phones. One old discount code still gives 90% off.", needs: "Turn off the old code" },
  { name: "Planner", look: "amber-cloud", device: "Laptop", time: "8:30 AM", says: "It’s Monday. I’m getting the week ready with three agents.",
    tasks: [["claude", "Sum up last week’s work", 4], ["grok", "Find tasks that are late", 3], ["codex", "Check what’s left to do", 5]],
    done: "4 tasks are late, and 2 of them block the launch.", needs: "Approve this week’s plan" },
  { name: "Bookkeeper", look: "umber-orb", device: "Home computer", time: "6:00 PM", says: "It’s the end of the month. I split the books between three agents.",
    tasks: [["codex", "Match 64 receipts", 6], ["claude", "Find missing invoices", 4], ["grok", "Add up sales by product", 3]],
    done: "62 receipts match. 2 have no order.", needs: "Look at 2 receipts" },
  { name: "Security", look: "ink-orb", device: "Server", time: "3:00 AM", says: "I run this check every night. Three agents are looking.",
    tasks: [["claude", "Look for leaked keys", 4], ["codex", "Update old packages", 6], ["grok", "Read new alerts", 3]],
    done: "No leaked keys found. 5 packages are up to date again.", needs: "Review 5 updates" },
];
