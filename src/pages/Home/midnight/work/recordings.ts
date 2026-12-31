/**
 * TEMPLATE: the Work and Spaces sections are waiting for real recordings of Misty.
 *
 * Until a slot has one, the page draws that screen from `@misty-ui/desktop` with made-up work. To fill a slot, save the
 * recording as `<name>.webm`, `<name>.mp4` and `<name>.webp` (its first frame) in `public/screenshots/home`, then
 * put its name and pixel size here. Every recording must:
 *   - show no device or system brand. The app prints the computer's name, so rename it first: "Laptop", not "Ana's MacBook"
 *   - be silent, loop cleanly, and leave out the frame around the screen, which the page draws
 */
export interface Shot { name: string; width: number; height: number }
export type Device = "computer" | "phone" | "tablet";

/**
 * The same agents and the same job on three devices.
 * - computer, 2280 x 1200: several agents working at once in the sidebar, with one job open
 * - phone, 876 x 1866: that job asks to run a command, and gets approved
 * - tablet, 1688 x 1228: that job is done, with every other agent's progress beside it
 */
export const DEVICE_SHOTS: Record<Device, Shot | null> = {
  computer: { name: "work-computer", width: 2280, height: 1200 }, phone: null, tablet: null,
};

/**
 * One Bot's chat each, by the Bot's name in `bots.ts`, 976 x 1264 and about 12 seconds long, which is how long a chat
 * stays up. Record only the chat, from its header to the message box: the Bot hands out tasks, they finish, it reports.
 */
export const BOT_SHOTS: Partial<Record<string, Shot>> = {};

export type SpacePage = "chat" | "tasks" | "calendar" | "memory" | "library";
/**
 * One page of a shared Space each, 2280 x 1200. The window on the page has exactly that shape, so nothing gets cropped.
 * - chat: people in a call with a shared screen, and a Bot's draft being sent in the channel
 * - tasks: cards moving across the board, one of them handed to an agent
 * - calendar: a week with plans and Bots' work in it
 * - memory: a note being shared, then an agent answering from it
 * - library: a person and an agent editing the same doc
 */
export const SPACE_SHOTS: Record<SpacePage, Shot | null> = { chat: null, tasks: null, calendar: null, memory: null, library: null };
