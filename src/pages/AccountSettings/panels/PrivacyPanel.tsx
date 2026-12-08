import { customRowClass, Row, Section } from "../components/SettingsRows";
import { DataSharing } from "./DataSharing";

export function PrivacyPanel() {
  return (
    <div>
      <Section title="Data">
        <div className={`${customRowClass} flex flex-col gap-2`}>
          <p className="text-control font-medium text-foreground">
            Your files stay on your computer.
          </p>
          <p className="text-control leading-relaxed text-muted-foreground">
            Your chats with agents, what they make in them, and the folders you
            lend them stay on this computer. Only what you or an agent adds to a
            project's artifacts is stored for that project's members, and agents
            may use what you are permitted to access.
          </p>
        </div>
      </Section>

      <Section title="Sharing">
        <DataSharing />
      </Section>

      <Section title="Policies">
        <Row label="Privacy policy">
          <a className="underline underline-offset-4" href="/privacy">
            Read
          </a>
        </Row>
        <Row label="Terms of service">
          <a className="underline underline-offset-4" href="/terms">
            Read
          </a>
        </Row>
        <Row label="License">
          <a className="underline underline-offset-4" href="/license">
            Read
          </a>
        </Row>
      </Section>
    </div>
  );
}
