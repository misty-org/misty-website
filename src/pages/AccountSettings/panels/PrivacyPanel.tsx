import { customRowClass, Row, Section } from "../components/SettingsRows";
import { DataSharing } from "./DataSharing";

export function PrivacyPanel() {
  return (
    <div>
      <Section title="Data">
        <div className={`${customRowClass} flex flex-col gap-2`}>
          <p className="text-control font-medium text-foreground">
            Your folders stay on your computer.
          </p>
          <p className="text-control leading-relaxed text-muted-foreground">
            The folders you give agents, and your conversations with them,
            stay on your computer. Saved memory, and your Spaces' messages,
            tasks and artifacts, are kept on the server for the people who may
            read them.
            They are not end-to-end encrypted, so whoever runs the server can
            read them too.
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
