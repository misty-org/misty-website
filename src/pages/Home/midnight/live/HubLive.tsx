import { StateMark, Surface, Switch, Text } from "@misty-ui/desktop";
import { Live } from "../Bento";
import { useTicks } from "../useLive";
import { Bot, Face } from "./demo";
import { Typed } from "./Typed";

const SKILLS = ["Write product pages", "Check every link"];
const USERS = ["Claude Code", "Scout"];

/** A GitHub repo goes in, its skills come out, and each agent gets a switch. */
export function HubLive() {
  const [ref, tick] = useTicks<HTMLDivElement>(1100, 9);
  const step = tick % 13;
  return (
    <Live says="Adding a GitHub repo in the Hub. Misty checks it, lists the two skills inside, and a switch turns each one on for Claude Code and the Bot Scout.">
      <div ref={ref} className="live-pad">
        <Surface tone="card" edge="field" radius="xl" className="flex items-center gap-3 px-3.5 py-3">
          <Text size="control" tone="bright" className="min-w-0 flex-1"><Typed key={Math.floor(tick / 13)} text="github.com/harbor/skills" speed={45} /></Text>
          <StateMark kind={step < 3 ? "working" : "done"} />
          <Text size="meta" tone="muted" className="max-[1160px]:hidden">{step < 3 ? "Checking" : "2 skills"}</Text>
        </Surface>
        {SKILLS.map((skill, row) => (
          <Surface key={skill} tone="card" edge="hairline" radius="xl" className="live-skill" data-on={step > 2 + row}>
            <Text size="control" weight="medium" tone="bright" className="min-w-0 flex-1">{skill}</Text>
            {USERS.map((who, index) => (
              <span key={who} className="flex items-center gap-1.5">
                {who === "Scout" ? <Bot name="Scout" size={20} /> : <Face who={who} size="xs" />}
                <Switch checked={step > 4 + row * 2 + index} aria-label={who} />
              </span>
            ))}
          </Surface>
        ))}
      </div>
    </Live>
  );
}
