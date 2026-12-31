import { useState } from "react";
import { NavLink } from "react-router";

import { InlineLink, Text } from "@misty-ui/desktop";

import { forgotPassword } from "../Auth/api";
import AuthCard from "../Auth/AuthCard";
import AuthField from "../Auth/AuthField";
import AuthMessage from "../Auth/AuthMessage";
import AuthShell from "../Auth/AuthShell";
import AuthSubmitButton from "../Auth/AuthSubmitButton";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function ask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await forgotPassword(email);
      setSent(true);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not connect to server");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthShell title={sent ? "Check your email" : "Forgot your password?"}>
      <AuthCard
        footer={
          <InlineLink asChild className="text-control">
            <NavLink to="/signin">Back to sign in</NavLink>
          </InlineLink>
        }
      >
        {sent ? (
          <Text wrap size="page" role="status">
            If {email} has a Misty account, an email is on its way. Its link works once and lasts 30
            minutes.
          </Text>
        ) : (
          <form onSubmit={(event) => void ask(event)} className="flex flex-col gap-5">
            <AuthField
              id="forgot-password-email"
              label="Email"
              type="email"
              value={email}
              autoComplete="email"
              placeholder="you@example.com"
              required
              onChange={setEmail}
            />
            {error ? <AuthMessage tone="error" message={error} /> : null}
            <AuthSubmitButton idleLabel="Email me a link" loading={loading} />
          </form>
        )}
      </AuthCard>
    </AuthShell>
  );
}
