import { Badge, Button, IconButton, ListRow, RowGroupSection, RowGroupStack, Surface, Text, ToolList, ToolRow } from "@misty-ui/desktop";
import { Camera, Home, Pause, Plus, RotateCw } from "lucide-react";
import { Live } from "../Bento";
import { useTicks } from "../useLive";
import { Bot } from "./demo";
import { Shop } from "./Shop";

/** A phone simulator running the shop, with the app's row of device buttons above it. */
export function SimulatorLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1000, 3);
  return (
    <Live says="The Simulator pane. A phone runs the shop, and its checkout fills in.">
      <div ref={ref} className="live-simulator">
        <div className="live-pane-bar">
          <Text size="control" weight="medium" tone="bright" className="flex-1">Phone</Text>
          <Badge tone="green">Live</Badge>
          <IconButton label="Pause preview"><Pause /></IconButton>
          <IconButton label="Capture one frame"><Camera /></IconButton>
          <IconButton label="Home"><Home /></IconButton>
          <IconButton label="Rotate"><RotateCw /></IconButton>
        </div>
        <div className="live-phone"><div><i /><Shop step={(tick % 7) - 1} /></div></div>
      </div>
    </Live>
  );
}

const STEPS = [
  { kind: "browser", name: "Opened", target: "the shop on a phone" },
  { kind: "browser", name: "Opened", target: "the shop on a tablet" },
  { kind: "read", name: "Read", target: "styles/menu.css" },
] as const;

/** What an agent left running. The open task takes its steps one at a time. */
export function TasksLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1400, 2);
  const shown = Math.min(STEPS.length, (tick % 6) + 1);
  return (
    <Live says="The Background tasks pane. Two helpers are running, one of them with its steps showing, and another has finished.">
      <div ref={ref} className="live-pane">
        <RowGroupStack>
          <RowGroupSection title="Running" count={2}>
            <ListRow label="Check the menu on every screen" description={`Helper, ${shown === 1 ? "1 step" : `${shown} steps`}`} state={{ kind: "working" }} />
            <div className="live-steps">
              <ToolList label="Steps">
                {STEPS.map((step, index) => <li key={step.target} data-on={index < shown}><ToolRow {...step} /></li>)}
              </ToolList>
            </div>
            <ListRow label="Run every test again" description="Background task" state={{ kind: "working" }} />
          </RowGroupSection>
          <RowGroupSection title="Finished">
            <ListRow label="Find the slow pages" description="Helper, 9 steps" state={{ kind: "done" }} />
            <ListRow className="live-if-room" label="Make the photos smaller" description="Helper, 14 steps" state={{ kind: "done" }} />
          </RowGroupSection>
        </RowGroupStack>
      </div>
    </Live>
  );
}

const JOBS = [["Answer new emails", "Weekdays at 9:00 on Home computer"], ["Check the prices", "Every 2 hours on Home computer"], ["Write the weekly report", "Mondays at 8:00 on Laptop"]] as const;

/** A Bot's automations. Each one takes a turn running. */
export function AutomationsLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(2200, 1);
  return (
    <Live says="Scout’s automations: answering new emails on weekdays, checking the prices every two hours, and writing the weekly report on Mondays.">
      <div ref={ref} className="live-pane live-automations">
        <div className="live-row">
          <Bot name="Scout" size={26} />
          <Text size="control" weight="semibold" tone="bright" className="flex-1">Scout’s automations</Text>
          <IconButton label="Add automation"><Plus /></IconButton>
        </div>
        {JOBS.map(([name, when], index) => {
          const running = tick % (JOBS.length + 1) === index;
          return (
            <Surface key={name} tone="faint" edge="hairline" radius="xl" className="grid gap-2.5 p-3">
              <div className="live-row">
                <span className="grid min-w-0 flex-1 gap-0.5"><Text size="control" weight="semibold" tone="bright">{name}</Text><Text size="caption" tone="muted">{when}</Text></span>
                <Badge tone={running ? "blue" : "green"}>{running ? "Running" : "Active"}</Badge>
              </div>
              <div className="live-row justify-between"><Button size="sm" variant="quiet">Pause</Button><Button size="sm" variant="secondary">Run now</Button></div>
            </Surface>
          );
        })}
      </div>
    </Live>
  );
}
