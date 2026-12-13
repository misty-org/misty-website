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
            The folders you give agents stay on your computer. Agent channels,
            with their threads and working folders, and a project's artifacts
            are kept on your Space's server for the people who may read them,
            encrypted at rest but not end-to-end, and agents may use what you
            are permitted to access.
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
