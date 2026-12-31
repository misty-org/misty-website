import { useLayoutEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate, useSearchParams } from "react-router";

import { useAuth } from "@/AuthContext";
import { InlineLink, Input, Text } from "@misty-ui/desktop";
import { passwordProblem } from "@/lib/accountPassword";
import { AuthRequestError, resetPassword } from "../Auth/api";
import AuthCard from "../Auth/AuthCard";
import AuthField from "../Auth/AuthField";
import AuthShell from "../Auth/AuthShell";
import AuthSubmitButton from "../Auth/AuthSubmitButton";
import { readServerLink } from "../Auth/serverLink";

const results: Record<string, string> = {
  reset: "Your password is changed, and you're signed out everywhere. Sign in to Misty with the new one.",
  expired: "This link has expired or was already used. Ask for a new one.",
  weak_password:
    "That password is too weak. Open the link in your email again and choose one with at least 8 characters, a lowercase letter and a special character.",
  breached_password:
    "That password has appeared in a data breach. Open the link in your email again and choose a different one.",
  failed: "Misty couldn't change your password. Open the link in your email and try again.",
};

export default function ResetPassword() {
  const location = useLocation();
  const navigate = useNavigate();
  const { refreshSession } = useAuth();
  const [params] = useSearchParams();
  const [link] = useState(() => readServerLink(location.hash, "/auth/reset-password"));
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [outcome, setOutcome] = useState<string | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const result = results[outcome ?? params.get("result") ?? ""];

  useLayoutEffect(() => {
    if (!location.hash) return;
    navigate(
      { pathname: location.pathname, search: location.search, hash: "" },
      { replace: true, preventScrollReset: true },
    );
  }, [location.hash, location.pathname, location.search, navigate]);

  function reset(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!link || loading) return;
    const problem = passwordProblem(password);
    setError(problem ?? "");
    if (problem) return;
    if (!link.ownServer) {
      form.current?.submit();
      return;
    }
    setLoading(true);
    resetPassword(link.token, password).then(
      async () => {
        await refreshSession().catch(() => undefined);
        setOutcome("reset");
      },
      (failure: unknown) => {
        setLoading(false);
        if (failure instanceof AuthRequestError && failure.code === "expired") {
          setOutcome("expired");
          return;
        }
        setError(failure instanceof Error ? failure.message : "Could not connect to server");
      },
    );
  }

  return (
    <AuthShell title={result === results.reset ? "Password changed" : "Choose a new password"}>
      <AuthCard
        footer={
          outcome ? (
            <InlineLink asChild className="text-control">
              {outcome === "reset" ? (
                <NavLink to="/signin">Sign in</NavLink>
              ) : (
                <NavLink to="/forgot-password">Get a new link</NavLink>
              )}
            </InlineLink>
          ) : undefined
        }
      >
        {result ? (
          <Text wrap size="body" tone="default" role="status" className="text-center">
            {result}
          </Text>
        ) : link ? (
          <form
            ref={form}
            method="post"
            action={link.action}
            onSubmit={reset}
            className="flex flex-col gap-5"
          >
            {!link.ownServer && (
              <Text wrap size="control" tone="muted" className="text-center">
                This changes your password on {link.server}.
              </Text>
            )}
            <Input type="hidden" name="token" value={link.token} />
            <AuthField
              id="new-password"
              label="New password"
              name="password"
              type="password"
              value={password}
              autoComplete="new-password"
              required
              disabled={loading}
              error={error}
              onChange={setPassword}
            />
            <AuthSubmitButton idleLabel="Change password" loading={loading} disabled={!password} />
          </form>
        ) : (
          <Text wrap size="body" tone="default" className="text-center">
            This link isn&apos;t complete. Open the link in your email again.
          </Text>
        )}
      </AuthCard>
    </AuthShell>
  );
}
