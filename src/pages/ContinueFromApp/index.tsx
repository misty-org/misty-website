import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";

import { useAuth } from "@/AuthContext";
import { Button, ButtonStack, PaneLoading, Text } from "@misty-ui/desktop";
import { redeemWebHandoff, SecondFactorRequired } from "../Auth/api";
import AuthCard from "../Auth/AuthCard";
import AuthShell from "../Auth/AuthShell";
import SecondFactorStep from "../Auth/SecondFactorStep";

function sitePath(next: string | null): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return "/";
  return next;
}

export default function ContinueFromApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const { refreshSession } = useAuth();
  const [code] = useState(() =>
    new URLSearchParams(location.hash.replace(/^#/, "")).get("code")?.trim() ?? "",
  );
  const [next] = useState(() => sitePath(params.get("next")));
  const [redeemFailed, setFailed] = useState(false);
  const [challenge, setChallenge] = useState<string | null>(null);
  const failed = !code || redeemFailed;
  const started = useRef(false);

  useLayoutEffect(() => {
    if (!location.hash) return;
    navigate(
      { pathname: location.pathname, search: location.search, hash: "" },
      { replace: true, preventScrollReset: true },
    );
  }, [location.hash, location.pathname, location.search, navigate]);

  useEffect(() => {
    if (started.current || !code) return;
    started.current = true;
    redeemWebHandoff(code).then(
      async () => {
        await refreshSession().catch(() => undefined);
        navigate(next, { replace: true });
      },
      (failure: unknown) => {
        if (failure instanceof SecondFactorRequired) setChallenge(failure.challenge);
        else setFailed(true);
      },
    );
  }, [code, navigate, next, refreshSession]);

  if (challenge) {
    return (
      <SecondFactorStep
        challenge={challenge}
        onSignedIn={async () => {
          await refreshSession().catch(() => undefined);
          navigate(next, { replace: true });
        }}
        onEnded={() => {
          setFailed(true);
          setChallenge(null);
        }}
        onBack={() => navigate("/signin", { state: { from: next } })}
      />
    );
  }

  return (
    <AuthShell title="Continue from Misty">
      <AuthCard>
        {failed ? (
          <div className="grid gap-5 text-center">
            <Text wrap size="body" tone="default" role="status">
              This link has expired or was already used. Open it again from Misty, or sign in here.
            </Text>
            <ButtonStack>
              <Button variant="primary" padding="roomy" onClick={() => navigate("/signin", { state: { from: next } })}>
                Sign in
              </Button>
            </ButtonStack>
          </div>
        ) : (
          <PaneLoading label="Signing you in" inline />
        )}
      </AuthCard>
    </AuthShell>
  );
}
