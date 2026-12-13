import { apiBase } from "../../lib/api_base";
import { sessionFetch } from "../../lib/session_fetch";

export interface AccountSession {
  id: string;
  name: string;
  client: string;
  platform: string;
  app_version: string;
  second_factor: boolean;
  created_at: string;
  last_used_at: string;
  expires_at: string;
  current: boolean;
}

const refusals: Record<string, string> = {
  wrong_code: "That code didn't work. Try the newest one.",
  second_factor_on: "Two-factor is already on.",
  second_factor_off: "Two-factor is off.",
  not_authenticated: "Sign in again to change this.",
  not_found: "That session has already ended.",
};

export class SecurityRequestError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code: string,
  ) {
    super(message);
    this.name = "SecurityRequestError";
  }
}

async function refusal(response: Response): Promise<SecurityRequestError> {
  const code = await response
    .json()
    .then((body: { code?: string }) => body.code ?? "")
    .catch(() => "");
  const message =
    refusals[code] ??
    (response.status === 429
      ? "Too many tries. Wait a minute, then try again."
      : response.status === 401
        ? refusals.not_authenticated
        : "Something went wrong. Try again.");
  return new SecurityRequestError(message, response.status, code);
}

async function send<T>(method: string, path: string, body?: unknown): Promise<T> {
  const response = await sessionFetch(`${apiBase}${path}`, {
    method,
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) throw await refusal(response);
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

export function startSecondFactor() {
  return send<{ secret: string; uri: string }>("POST", "/me/second-factor");
}

export function confirmSecondFactor(code: string) {
  return send<{ backup_codes: string[]; signed_out?: number }>("POST", "/me/second-factor/confirm", {
    code,
  });
}

export function regenerateBackupCodes(code: string) {
  return send<{ backup_codes: string[] }>("POST", "/me/second-factor/backup-codes", { code });
}

export function removeSecondFactor(code: string) {
  return send<void>("DELETE", "/me/second-factor", { code });
}

export function fetchSessions() {
  return send<{ sessions: AccountSession[] }>("GET", "/me/sessions").then(({ sessions }) => sessions);
}

export function signOutSession(id: string) {
  return send<void>("DELETE", `/me/sessions/${encodeURIComponent(id)}`);
}

export function signOutOtherSessions() {
  return send<{ signed_out: number }>("POST", "/me/sessions/sign-out-others").then(
    ({ signed_out }) => signed_out,
  );
}
