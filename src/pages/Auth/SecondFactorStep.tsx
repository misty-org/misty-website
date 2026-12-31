import { useState } from "react";

import { InlineLink } from "@misty-ui/desktop";

import { answerSecondFactor, AuthRequestError, type AuthUser } from "./api";
import AuthCard from "./AuthCard";
import AuthField from "./AuthField";
import AuthMessage from "./AuthMessage";
import AuthShell from "./AuthShell";
import AuthSubmitButton from "./AuthSubmitButton";

const expired = "That took too long, or there were too many tries. Sign in again.";

function retryMessage(err: unknown): string | null {
  if (!(err instanceof AuthRequestError)) return "Could not connect to server";
  if (err.code === "wrong_code") {
    return "That code didn't work. Try the newest one, or a backup code you haven't used.";
  }
  if (err.status === 429) return "Too many tries. Wait a minute, then try again.";
  if (err.status && err.status >= 500) return "Something went wrong. Try again.";
  return null;
}

export default function SecondFactorStep({
  challenge,
  onSignedIn,
  onEnded,
  onBack,
}: {
  challenge: string;
  onSignedIn: (user: AuthUser) => Promise<void>;
  onEnded: (reason: unknown) => void | Promise<void>;
  onBack: () => void;
}) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    let user: AuthUser;
    try {
      user = await answerSecondFactor(challenge, code);
    } catch (err) {
      const retry = retryMessage(err);
      if (retry) {
        setError(retry);
        setLoading(false);
        return;
      }
      const isExpired = err instanceof AuthRequestError && err.code === "second_factor_expired";
      await onEnded(isExpired ? new Error(expired) : err);
      return;
    }

    try {
      await onSignedIn(user);
    } catch (err) {
      await onEnded(err);
    }
  }

  return (
    <AuthShell title="Enter your code">
      <AuthCard
        footer={
          <InlineLink className="text-control" onClick={onBack}>
            Back to sign in
          </InlineLink>
        }
      >
        <form onSubmit={(event) => void submit(event)} className="flex flex-col gap-5">
          <AuthField
            id="signin-code"
            label="Code from your authenticator app, or a backup code"
            value={code}
            autoComplete="one-time-code"
            autoFocus
            required
            onChange={setCode}
          />
          {error ? <AuthMessage tone="error" message={error} /> : null}
          <AuthSubmitButton idleLabel="Sign in" loading={loading} disabled={!code.trim()} />
        </form>
      </AuthCard>
    </AuthShell>
  );
}
