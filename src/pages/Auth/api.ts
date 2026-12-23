import { sessionFetch } from "../../lib/session_fetch";
import { apiBase } from "../../lib/api_base";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export class AuthRequestError extends Error {
  readonly code?: string;
  readonly proof?: string;
  readonly status?: number;

  constructor(message: string, code?: string, proof?: string, status?: number) {
    super(message);
    this.code = code;
    this.proof = proof;
    this.status = status;
  }
}

export class SecondFactorRequired extends AuthRequestError {
  readonly challenge: string;
  readonly returnTo: string | null;

  constructor(challenge: string, returnTo: string | null = null) {
    super("Enter the code from your authenticator app.", "second_factor_required", undefined, 401);
    this.challenge = challenge;
    this.returnTo = returnTo;
  }
}

interface LoginResponse {
  user_id: string;
  username: string;
  email: string;
}

async function request<T>(path: string, body: unknown): Promise<T> {
  const response = await sessionFetch(`${apiBase}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    credentials: "include",
  });

  const contentType = response.headers.get("Content-Type") ?? "";
  const isJSON = contentType.includes("application/json");
  const payload = isJSON ? await response.json() : await response.text();

  if (!response.ok) {
    if (payload?.code === "second_factor_required" && typeof payload.challenge === "string") {
      throw new SecondFactorRequired(payload.challenge);
    }
    const message =
      typeof payload === "string"
        ? payload.trim()
        : typeof payload?.message === "string"
          ? payload.message
          : "Something went wrong";
    throw new AuthRequestError(
      message || "Something went wrong",
      typeof payload === "string" ? undefined : payload?.code,
      typeof payload === "string" ? undefined : payload?.proof,
      response.status,
    );
  }

  return payload as T;
}

function signedInUser(data: LoginResponse): AuthUser {
  return {
    id: data.user_id,
    name: data.username,
    email: data.email,
  };
}

export async function signInRequest(
  email: string,
  password: string,
): Promise<AuthUser> {
  return signedInUser(await request<LoginResponse>("/login", { email, password }));
}

export async function answerSecondFactor(challenge: string, code: string): Promise<AuthUser> {
  return signedInUser(
    await request<LoginResponse>("/auth/second-factor", {
      challenge,
      code: code.replace(/\s/g, ""),
    }),
  );
}

const googleFlowKey = "misty.google-sign-in";

export async function beginGoogleSignIn(returnTo: string | null): Promise<void> {
  const flow = await request<{ url: string; flow_token: string }>("/auth/google", {
    website: true,
  });
  sessionStorage.setItem(
    googleFlowKey,
    JSON.stringify({ token: flow.flow_token, returnTo }),
  );
  window.location.assign(flow.url);
}

export async function completeGoogleSignIn(code: string): Promise<string | null> {
  const saved = sessionStorage.getItem(googleFlowKey);
  sessionStorage.removeItem(googleFlowKey);
  const flow = saved ? (JSON.parse(saved) as { token: string; returnTo: string | null }) : null;
  if (!flow) throw new Error("This Google sign-in has expired. Try again.");
  try {
    await request("/auth/google/complete", { flow_token: flow.token, completion_code: code });
  } catch (err) {
    throw err instanceof SecondFactorRequired
      ? new SecondFactorRequired(err.challenge, flow.returnTo)
      : err;
  }
  return flow.returnTo;
}

const googleSignInErrors: Record<string, string> = {
  password_account: "This email already exists as a Misty account. Please sign in with your email and password instead.",
  provider_conflict: "This email already exists as a Misty account under a different Google account. Please sign in with that Google account instead.",
  registration_closed: "This server isn't taking new accounts.",
  email_not_allowed: "This email isn't on this server's list. Ask whoever runs it to add you.",
  access_denied: "Google sign-in was cancelled.",
};

export function googleSignInErrorMessage(code: string): string {
  return googleSignInErrors[code] ?? "Could not sign in with Google.";
}

export async function registerRequest(
  username: string,
  email: string,
  password: string,
): Promise<{ confirmEmail: boolean }> {
  const answer = await request<{ status?: string }>("/register", {
    username,
    email,
    password,
  });
  return { confirmEmail: answer.status === "confirm_email" };
}

export async function confirmEmailSignIn(token: string, password: string): Promise<void> {
  await request("/auth/confirm-email/sign-in", { token, password });
}

export async function forgotPassword(email: string): Promise<void> {
  await request("/auth/forgot-password", { email });
}

export async function resetPassword(token: string, password: string): Promise<void> {
  await request("/auth/reset-password", { token, password });
}

export async function redeemWebHandoff(code: string): Promise<void> {
  await request("/auth/web-handoff", { code });
}


