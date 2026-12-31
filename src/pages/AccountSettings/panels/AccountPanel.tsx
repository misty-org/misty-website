import { useState } from "react";

import { Button, Field, InlineLink, Input, RowGroupStack, RowItem, Text } from "@misty-ui/desktop";

import { updateUsername, type MeResponse } from "../api";
import { AvatarUpload } from "./components/AvatarUpload";
import { DangerZone } from "./components/DangerZone";
import { InviteLink } from "./components/InviteLink";
import { Sessions } from "./components/Sessions";
import { TwoFactor } from "./components/TwoFactor";
import { SaveFeedback } from "../components/SaveFeedback";
import { Row, Section } from "../components/SettingsRows";
import { useSave } from "../useSave";

export function AccountPanel({
  me,
  onUpdated,
  onAvatarUploaded,
  onDeleted,
}: {
  me: MeResponse;
  onUpdated: (username: string) => void;
  onAvatarUploaded: () => void;
  onDeleted: () => void;
}) {
  const [username, setUsername] = useState(me.username);
  const { saving, error, ok, save } = useSave(async () => {
    const saved = await updateUsername(username.trim());
    setUsername(saved);
    onUpdated(saved);
  });
  const joined = new Date(me.created_at).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <RowGroupStack>
      <Section title="Details">
        <RowItem multiline className="flex-col items-stretch gap-4 py-3">
          <AvatarUpload me={me} onUploaded={onAvatarUploaded} />

          <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <Field label="Username">
              <Input
                id="account-username"
                type="text"
                autoComplete="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
              />
            </Field>
            <div className="flex items-center gap-3">
              <Button
                variant="primary"
                onClick={save}
                disabled={
                  saving || username.trim() === "" || username.trim() === me.username
                }
                aria-busy={saving}
              >
                Save changes
              </Button>
              <SaveFeedback ok={ok} error={error} />
            </div>
          </div>

          <Field label="Email" hint="Email cannot be changed.">
            <Input
              id="account-email"
              type="email"
              value={me.email}
              disabled
            />
          </Field>
        </RowItem>

        <Row label="Member since">{joined}</Row>
        <Row label="User id">
          <Text bare size="control" tone="muted">
            {me.id}
          </Text>
        </Row>
      </Section>

      <Section title="Invites">
        <InviteLink />
      </Section>

      <Section title="Security">
        {me.provider === "misty" ? (
          <Row label="Password">
            <InlineLink asChild>
              <a href="/sign-in">Forgot your password?</a>
            </InlineLink>
          </Row>
        ) : null}
        <TwoFactor on={Boolean(me.second_factor)} />
      </Section>

      <Section title="Sessions">
        <Sessions />
      </Section>

      <Section title="Danger">
        <DangerZone onDeleted={onDeleted} />
      </Section>
    </RowGroupStack>
  );
}
