import { InlineLink, RowGroupStack, RowItem, Text } from "@misty-ui/desktop";

import { Row, Section } from "../components/SettingsRows";
import { DataSharing } from "./DataSharing";

export function PrivacyPanel() {
  return (
    <RowGroupStack>
      <Section title="Data">
        <RowItem multiline className="flex-col items-start gap-2 py-2">
          <Text wrap size="control" weight="medium" tone="bright">
            Your folders stay on your computer.
          </Text>
          <Text wrap size="control" tone="muted">
            The folders you give agents stay on your computer. Your
            conversations with agents, saved memory, and your Spaces&apos; messages,
            tasks, shared workspaces and artifacts are kept on the server for
            the people who may read them. Personal agent chats are private by
            default, unless you explicitly share a Build chat view-only with
            chosen people in one Space (Bot, helper and page chats can&apos;t be
            shared). Shared Build chats are cleaned of local paths, outside
            file names and recognized secrets, never enter Space memory or
            Space search, and can be unshared at any time. In a Build chat that
            runs in its own VM, you can also let chosen people work: what they
            write or approve there is stored with the chat and shown to
            everyone it is shared with, and it uses your agent account. In a shared
            workspace, everyone in it reads the chats and can queue messages on
            their own computer, while only the sender answers what their agent
            asks unless they allow teammates to answer plain questions there
            (permission requests, secrets and plans always stay with the
            sender). None of this is end-to-end encrypted, so whoever runs the
            server can read it too.
          </Text>
        </RowItem>
      </Section>

      <Section title="Sharing">
        <DataSharing />
      </Section>

      <Section title="Policies">
        <Row label="Privacy policy">
          <InlineLink asChild>
            <a href="/privacy">Read</a>
          </InlineLink>
        </Row>
        <Row label="Terms of service">
          <InlineLink asChild>
            <a href="/terms">Read</a>
          </InlineLink>
        </Row>
        <Row label="License">
          <InlineLink asChild>
            <a href="/license">Read</a>
          </InlineLink>
        </Row>
      </Section>
    </RowGroupStack>
  );
}
