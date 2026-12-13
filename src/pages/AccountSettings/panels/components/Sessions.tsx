import { useEffect, useState } from "react";

import {
  Button,
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  FieldError,
  notify,
  PaneLoading,
  Text,
  useNow,
} from "@misty/ui";

import { DesktopSettingsRow } from "@/components/settings";
import type { AccountSession } from "../../security_api";
import { activeWords, sessionName, where } from "../../session_words";
import { useSessionsStore } from "../../sessions_store";

function describe(session: AccountSession, now: number) {
  const place = where(session);
  if (session.current) return place || undefined;
  const active = activeWords(session.last_used_at, now);
  if (!place) return active || undefined;
  return active
    ? `${place}, ${active.charAt(0).toLowerCase()}${active.slice(1)}`
    : place;
}

type Asking =
  { kind: "one"; session: AccountSession } | { kind: "others"; count: number };

function SignOutDialog({
  asking,
  open,
  onClose,
}: {
  asking: Asking | null;
  open: boolean;
  onClose: () => void;
}) {
  const signOut = useSessionsStore((state) => state.signOut);
  const signOutOthers = useSessionsStore((state) => state.signOutOthers);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const close = () => {
    if (busy) return;
    setError("");
    onClose();
  };
  const confirm = async () => {
    if (!asking) return;
    setBusy(true);
    setError("");
    try {
      if (asking.kind === "one") {
        await signOut(asking.session.id);
        notify({ message: `${sessionName(asking.session)} was signed out.` });
      } else {
        const count = await signOutOthers();
        notify({
          message:
            count === 1
              ? "1 other session was signed out."
              : `${count} other sessions were signed out.`,
        });
      }
      setBusy(false);
      onClose();
    } catch (reason) {
      setBusy(false);
      setError(
        reason instanceof Error
          ? reason.message
          : "That didn’t go through. Try again.",
      );
    }
  };
  return (
    <Dialog
      open={open && Boolean(asking)}
      onOpenChange={(next) => (next ? undefined : close())}
    >
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>
            {asking?.kind === "one"
              ? `Sign out of ${sessionName(asking.session)}?`
              : asking?.count === 1
                ? "Sign out of 1 other session?"
                : `Sign out of ${asking?.count ?? 0} other sessions?`}
          </DialogTitle>
        </DialogHeader>
        <DialogBody className="grid gap-2">
          <Text as="p" size="body" tone="muted" wrap className="m-0">
            {asking?.kind === "one"
              ? "It has to sign in again to reach your account."
              : "Every other device has to sign in again to reach your account."}
          </Text>
          <FieldError message={error} />
        </DialogBody>
        <DialogFooter>
          <Button variant="quiet" disabled={busy} onClick={close}>
            Cancel
          </Button>
          <Button
            variant="primary"
            disabled={busy}
            onClick={() => void confirm()}
          >
            Sign out
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function Sessions() {
  const sessions = useSessionsStore((state) => state.sessions);
  const error = useSessionsStore((state) => state.error);
  const load = useSessionsStore((state) => state.load);
  const reset = useSessionsStore((state) => state.reset);
  const now = useNow();
  const [asking, setAsking] = useState<Asking | null>(null);
  const [open, setOpen] = useState(false);
  const ask = (next: Asking) => {
    setAsking(next);
    setOpen(true);
  };

  useEffect(() => {
    void load();
    const reload = () => {
      if (document.visibilityState === "visible") void load();
    };
    document.addEventListener("visibilitychange", reload);
    return () => {
      document.removeEventListener("visibilitychange", reload);
      reset();
    };
  }, [load, reset]);

  if (!sessions)
    return (
      <PaneLoading
        label="Loading sessions"
        inline
        what="your sessions"
        error={error || null}
        onRetry={() => void load()}
      />
    );

  const others = sessions.filter((session) => !session.current);
  return (
    <>
      {sessions.map((session) => (
        <DesktopSettingsRow
          key={session.id}
          label={sessionName(session)}
          description={describe(session, now)}
        >
          {session.current ? (
            <Text size="meta" tone="muted">
              This device
            </Text>
          ) : (
            <Button
              variant="secondary"
              onClick={() => ask({ kind: "one", session })}
            >
              Sign out
            </Button>
          )}
        </DesktopSettingsRow>
      ))}
      {others.length > 1 ? (
        <DesktopSettingsRow label="Sign out of other sessions">
          <Button
            variant="secondary"
            onClick={() => ask({ kind: "others", count: others.length })}
          >
            Sign out all…
          </Button>
        </DesktopSettingsRow>
      ) : null}
      <SignOutDialog
        asking={asking}
        open={open}
        onClose={() => setOpen(false)}
      />
    </>
  );
}
