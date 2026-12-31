import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router";
import { useAuth } from "../../AuthContext";
import { InlineLink } from "@misty-ui/desktop";
import { safeInternalPath } from "@/lib/navigation";
import AuthCard from "../Auth/AuthCard";
import AuthShell from "../Auth/AuthShell";
import GoogleSignInButton from "../Auth/GoogleSignInButton";
import SecondFactorStep from "../Auth/SecondFactorStep";
import {
  AuthRequestError,
  SecondFactorRequired,
  completeGoogleSignIn,
  googleSignInErrorMessage,
  signInRequest,
  type AuthUser,
} from "../Auth/api";
import { fetchSubscriptionWithProof, type MeResponse } from "../AccountSettings/api";
import PaymentFailedCard from "./PaymentFailedCard";
import SignInForm from "./SignInForm";

interface SignInContext {
  email: string;
  password: string;
  me: MeResponse | null;
}

async function unpaidProof(err: unknown): Promise<string | null> {
  if (!(err instanceof AuthRequestError) || !err.proof) return null;
  try {
    const { status } = await fetchSubscriptionWithProof(err.proof);
    return status === "past_due" || status === "unpaid" ? err.proof : null;
  } catch {
    return null;
  }
}

interface CodeStep {
  asked: SecondFactorRequired;
  google: boolean;
}

interface SignInProps {
  onSignedIn?: (user: AuthUser, context: SignInContext) => void | Promise<void>;
}

export default function SignIn({ onSignedIn }: SignInProps = {}) {
  const { refreshSession } = useAuth();
  const location = useLocation();
  const returnTo = safeInternalPath(
    (location.state as { from?: string } | null)?.from,
  );

  const [google] = useState(() => {
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    return { refused: fragment.get("google_error"), code: fragment.get("google_code") };
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(Boolean(!google.refused && google.code));
  const [error, setError] = useState(() =>
    google.refused ? googleSignInErrorMessage(google.refused) : "",
  );
  const [cardProof, setCardProof] = useState<string | null>(null);
  const [codeStep, setCodeStep] = useState<CodeStep | null>(null);
  const googleHandled = useRef(false);

  useEffect(() => {
    if (googleHandled.current || (!google.refused && !google.code)) return;
    googleHandled.current = true;
    window.history.replaceState(null, "", window.location.pathname);
    if (google.refused || !google.code) return;
    void completeGoogleSignIn(google.code)
      .then(async (headedTo) => {
        await refreshSession();
        window.location.replace(safeInternalPath(headedTo ?? undefined) ?? "/");
      })
      .catch(async (err) => {
        if (err instanceof SecondFactorRequired) {
          setCodeStep({ asked: err, google: true });
          setLoading(false);
          return;
        }
        const proof = await unpaidProof(err);
        setCardProof(proof);
        if (!proof) setError(err instanceof Error ? err.message : "Could not sign in with Google.");
        setLoading(false);
      });
  }, [google, refreshSession]);

  async function handleSignIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await finishSignIn(await signInRequest(email, password));
    } catch (err) {
      if (err instanceof SecondFactorRequired) {
        setCodeStep({ asked: err, google: false });
      } else {
        await showFailure(err);
      }
    } finally {
      setLoading(false);
    }
  }

  async function finishSignIn(user: AuthUser) {
    const me = await refreshSession();
    await onSignedIn?.(user, { email, password, me });
    window.location.replace(returnTo ?? "/");
  }

  async function showFailure(err: unknown) {
    const proof = await unpaidProof(err);
    setCardProof(proof);
    if (!proof) setError(err instanceof Error ? err.message : "Could not connect to server");
  }

  async function finishCodeStep(user: AuthUser, step: CodeStep) {
    if (!step.google) return finishSignIn(user);
    await refreshSession();
    window.location.replace(safeInternalPath(step.asked.returnTo ?? undefined) ?? "/");
  }

  async function endCodeStep(err: unknown) {
    await showFailure(err);
    setPassword("");
    setCodeStep(null);
  }

  if (cardProof) {
    return <PaymentFailedCard proof={cardProof} onBack={() => setCardProof(null)} />;
  }

  if (codeStep) {
    return (
      <SecondFactorStep
        challenge={codeStep.asked.challenge}
        onSignedIn={(user) => finishCodeStep(user, codeStep)}
        onEnded={endCodeStep}
        onBack={() => setCodeStep(null)}
      />
    );
  }

  return (
    <AuthShell title="Welcome back">
      <AuthCard
        footer={
          <InlineLink asChild className="text-control">
            <NavLink to="/register" state={location.state}>Don’t have an account? Create one</NavLink>
          </InlineLink>
        }
      >
        <div className="flex flex-col gap-5">
          <SignInForm
            email={email}
            password={password}
            loading={loading}
            error={error}
            onEmailChange={setEmail}
            onPasswordChange={setPassword}
            onSubmit={handleSignIn}
          />
          <GoogleSignInButton returnTo={returnTo} disabled={loading} onError={setError} />
        </div>
      </AuthCard>
    </AuthShell>
  );
}
