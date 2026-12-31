import { Activity, Laptop, Pencil, Plus, ShieldCheck, Wrench } from "lucide-react";
import {
  AgentFace, BotIcon, Button, ChannelHeader, ChannelMessage, ChannelMessageText, MessageComposer, MessageComposerSend, SectionHeading,
  Surface, Text, TurnTasks, composerDockClass,
} from "@misty-ui/desktop";
import { ENGINES, type DemoBot } from "./bots";

/** Steps of a Bot's turn on screen: it hands out its tasks, waits for the agents, then reports. */
export const HAND_OUT = 1, REPORT = 8, TURN = 13;
const none = () => {};
const HEADER = [
  { id: "edit", label: "Edit", icon: Pencil, priority: 2, onSelect: none },
  { id: "activity", label: "Activity", icon: Activity, priority: 4, onSelect: none },
  { id: "tools", label: "Toolkit", icon: Wrench, priority: 3, onSelect: none },
];

/** The app's Bot chat, laid out from the same `@misty-ui/desktop` pieces: its header, message, handed-out tasks, report and message box. */
export function BotPane({ bot, step }: { bot: DemoBot; step: number }) {
  const state = step >= REPORT ? "needs_you" : "working";
  const ended = (steps: number) => step >= HAND_OUT + steps;
  const finished = bot.tasks.filter(([, , steps]) => ended(steps)).length;
  const face = (size: number) => <BotIcon variant={bot.look} seed={bot.name} state={state} size={size} />;
  return (
    <div className="bot-pane">
      <ChannelHeader leading={face(24)} name={bot.name} topic={bot.device} actionsLabel="Bot tools" actions={HEADER} />
      <div className="bot-stream">
        <ChannelMessage name={bot.name} avatar={face(40)} time={`Today at ${bot.time}`} dateTime="2026-12-21T09:00:00Z">
          <ChannelMessageText>{bot.says}</ChannelMessageText>
          <div className="bot-tasks">
            <TurnTasks
              label="Tasks" head={`${finished} of ${bot.tasks.length} done`}
              tasks={bot.tasks.map(([engine, title, steps]) => ({
                id: title, state: step < HAND_OUT ? "pending" : ended(steps) ? "done" : "working",
                title: <span className="bot-task"><span>{title}</span><span className="bot-worker"><AgentFace size="xs" mark={`engine:${engine}`} /><b>{ENGINES[engine]}</b></span></span>,
              }))}
            />
          </div>
          {step >= REPORT && (
            <Surface tone="card" edge="hairline" radius="xl" className="bot-report dev-in">
              <div><SectionHeading as="h3" title="Done" /><Text size="control" wrap>{bot.done}</Text></div>
              <div>
                <SectionHeading as="h3" title="Needs you" />
                <Surface tone="faint" radius="lg" className="bot-needs"><Text size="meta" wrap>{bot.needs}</Text><Button size="sm" variant="secondary">Review</Button></Surface>
              </div>
            </Surface>
          )}
        </ChannelMessage>
      </div>
      <div className={`${composerDockClass} bot-dock`}>
        <MessageComposer
          variant="dock" inputProps={{ placeholder: `Message ${bot.name}…`, "aria-label": "Message", readOnly: true, rows: 1 }}
          items={[
            { id: "add", label: "Add", icon: Plus, priority: 3, onSelect: none },
            { id: "mode", label: "Ask", icon: ShieldCheck, priority: 1, onSelect: none },
            { id: "device", label: bot.device, icon: Laptop, priority: 2, onSelect: none },
          ]}
          end={<MessageComposerSend label="Send" disabled />}
        />
      </div>
    </div>
  );
}
