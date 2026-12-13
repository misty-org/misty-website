import { useEffect, useState } from "react";

import {
  Button,
  Checkbox,
  CopyButton,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Field,
  Input,
  Label,
  notify,
  PaneLoading,
  QrCode,
  Surface,
  Text,
  WordGrid,
} from "@misty/ui";

import { DesktopSettingsRow } from "@/components/settings";
import { useUserStore } from "@/store/user_store";
import {
  confirmSecondFactor,
  regenerateBackupCodes,
  removeSecondFactor,
  startSecondFactor,
} from "../../security_api";
import { useSessionsStore } from "../../sessions_store";

const message = (reason: unknown) =>
  reason instanceof Error ? reason.message : "Something went wrong. Try again.";

const groupedSecret = (secret: string) => secret.match(/.{1,4}/g)?.join(" ") ?? secret;

const sixDigits = (code: string) => /^\d{6}$/.test(code.replace(/\s/g, ""));

function BackupCodes({
  codes,
  saved,
  onSavedChange,
}: {
  codes: string[];
  saved: boolean;
  onSavedChange: (saved: boolean) => void;
}) {
  return (
    <DialogBody className="grid gap-4">
      <Text as="p" size="body" tone="muted" wrap className="m-0">
        Each code signs you in once if you don&apos;t have your authenticator app. They show only
        once.
      </Text>
      <Surface tone="well" radius="lg" className="grid gap-3 p-4">
        <WordGrid words={codes} columns={2} />
        <div className="flex justify-end">
          <CopyButton value={codes.join("\n")} label="Copy the codes" />
        </div>
      </Surface>
      <div className="flex items-center gap-2">
        <Checkbox
          id="backup-codes-saved"
          checked={saved}
          onCheckedChange={(next) => onSavedChange(next === true)}
        />
        <Label htmlFor="backup-codes-saved">I saved these codes somewhere safe</Label>
      </div>
    </DialogBody>
  );
}

function signedOutNotice(count: number | undefined) {
  if (!count) return;
  notify({
    message:
      count === 1
        ? "1 other session was signed out. It needs your code to sign in again."
        : `${count} other sessions were signed out. They need your code to sign in again.`,
  });
}

function TurnOnDialog({ onClose, onTurnedOn }: { onClose: () => void; onTurnedOn: () => void }) {
  const [started, setStarted] = useState<{ secret: string; uri: string } | null>(null);
  const [startError, setStartError] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [codes, setCodes] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let alive = true;
    startSecondFactor()
      .then((answer) => {
        if (alive) setStarted(answer);
      })
      .catch((reason: unknown) => {
        if (alive) setStartError(message(reason));
      });
    return () => {
      alive = false;
    };
  }, [attempt]);

  const retry = () => {
    setStartError("");
    setAttempt((count) => count + 1);
  };

  const confirm = async () => {
    setBusy(true);
    setError("");
    try {
      const answer = await confirmSecondFactor(code.replace(/\s/g, ""));
      setCodes(answer.backup_codes);
      onTurnedOn();
      void useSessionsStore.getState().load();
      signedOutNotice(answer.signed_out);
    } catch (reason) {
      setError(message(reason));
    } finally {
      setBusy(false);
    }
  };

  const showingCodes = codes.length > 0;
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (open || (showingCodes && !saved)) return;
        onClose();
      }}
    >
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>{showingCodes ? "Backup codes" : "Turn on two-factor"}</DialogTitle>
        </DialogHeader>
        {showingCodes ? (
          <BackupCodes codes={codes} saved={saved} onSavedChange={setSaved} />
        ) : !started ? (
          <DialogBody>
            <PaneLoading
              label="Starting two-factor"
              inline
              what="two-factor"
              error={startError || null}
              onRetry={retry}
            />
          </DialogBody>
        ) : (
          <DialogBody className="grid gap-4">
            <Text as="p" size="body" tone="muted" wrap className="m-0">
              Scan this with your authenticator app, or add the key by hand, then enter the 6-digit
              code it shows.
            </Text>
            <div className="flex justify-center">
              <QrCode value={started.uri} label="Scan with your authenticator app" />
            </div>
            <Surface
              tone="well"
              radius="lg"
              className="flex items-center justify-between gap-3 p-4"
            >
              <Text size="body" tone="bright">
                {groupedSecret(started.secret)}
              </Text>
              <CopyButton value={started.secret} label="Copy the key" />
            </Surface>
            <Field label="Code" error={error}>
              <Input
                value={code}
                inputMode="numeric"
                autoComplete="one-time-code"
                onChange={(event) => {
                  setCode(event.target.value);
                  setError("");
                }}
              />
            </Field>
          </DialogBody>
        )}
        <DialogFooter>
          {showingCodes ? (
            <Button variant="primary" disabled={!saved} onClick={onClose}>
              Done
            </Button>
          ) : (
            <>
              <Button variant="quiet" onClick={onClose}>
                Cancel
              </Button>
              <Button
                variant="primary"
                disabled={busy || !started || !sixDigits(code)}
                onClick={() => void confirm()}
              >
                Turn on
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function NewCodesDialog({ onClose }: { onClose: () => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [codes, setCodes] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  const make = async () => {
    setBusy(true);
    setError("");
    try {
      setCodes((await regenerateBackupCodes(code.trim())).backup_codes);
    } catch (reason) {
      setError(message(reason));
    } finally {
      setBusy(false);
    }
  };

  const showingCodes = codes.length > 0;
  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (open || (showingCodes && !saved)) return;
        onClose();
      }}
    >
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>{showingCodes ? "Backup codes" : "Make new backup codes?"}</DialogTitle>
        </DialogHeader>
        {showingCodes ? (
          <BackupCodes codes={codes} saved={saved} onSavedChange={setSaved} />
        ) : (
          <DialogBody className="grid gap-4">
            <Text as="p" size="body" tone="muted" wrap className="m-0">
              Your old backup codes stop working.
            </Text>
            <Field label="Code from your authenticator app, or a backup code" error={error}>
              <Input
                value={code}
                autoComplete="one-time-code"
                onChange={(event) => {
                  setCode(event.target.value);
                  setError("");
                }}
              />
            </Field>
          </DialogBody>
        )}
        <DialogFooter>
          {showingCodes ? (
            <Button variant="primary" disabled={!saved} onClick={onClose}>
              Done
            </Button>
          ) : (
            <>
              <Button variant="quiet" onClick={onClose}>
                Cancel
              </Button>
              <Button
                variant="primary"
                disabled={busy || !code.trim()}
                onClick={() => void make()}
              >
                Make new codes
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function TurnOffDialog({ onClose, onTurnedOff }: { onClose: () => void; onTurnedOff: () => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const turnOff = async () => {
    setBusy(true);
    setError("");
    try {
      await removeSecondFactor(code.trim());
      onTurnedOff();
      onClose();
    } catch (reason) {
      setError(message(reason));
      setBusy(false);
    }
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>Turn off two-factor?</DialogTitle>
        </DialogHeader>
        <DialogBody className="grid gap-4">
          <Text as="p" size="body" tone="muted" wrap className="m-0">
            Signing in will only ask for your password. Your backup codes stop working.
          </Text>
          <Field label="Code from your authenticator app, or a backup code" error={error}>
            <Input
              value={code}
              autoComplete="one-time-code"
              onChange={(event) => {
                setCode(event.target.value);
                setError("");
              }}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="quiet" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" disabled={busy || !code.trim()} onClick={() => void turnOff()}>
            Turn off
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function TwoFactor({ on }: { on: boolean }) {
  const patchMe = useUserStore((state) => state.patchMe);
  const [open, setOpen] = useState<"on" | "off" | "codes" | null>(null);
  const close = () => setOpen(null);

  return (
    <>
      <DesktopSettingsRow
        label="Two-factor authentication"
        description={
          on ? "Signing in asks for a code from your authenticator app" : "Signing in asks only for your password"
        }
      >
        <Button variant="secondary" onClick={() => setOpen(on ? "off" : "on")}>
          {on ? "Turn off…" : "Turn on…"}
        </Button>
      </DesktopSettingsRow>
      {on ? (
        <DesktopSettingsRow
          label="Backup codes"
          description="Each signs you in once without your authenticator app"
        >
          <Button variant="secondary" onClick={() => setOpen("codes")}>
            Make new codes…
          </Button>
        </DesktopSettingsRow>
      ) : null}
      {open === "on" ? (
        <TurnOnDialog onClose={close} onTurnedOn={() => patchMe({ second_factor: true })} />
      ) : null}
      {open === "codes" ? <NewCodesDialog onClose={close} /> : null}
      {open === "off" ? (
        <TurnOffDialog onClose={close} onTurnedOff={() => patchMe({ second_factor: false })} />
      ) : null}
    </>
  );
}
