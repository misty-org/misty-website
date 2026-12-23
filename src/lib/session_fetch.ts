import { apiBase } from "./api_base";
import { dpopProof, rememberDpopNonce } from "./dpop";

const signInPaths = [
  "/login",
  "/register",
  "/logout",
  "/auth/refresh",
  "/auth/second-factor",
  "/auth/google/complete",
  "/auth/web-handoff",
];

let refreshing: Promise<boolean> | undefined;
let refreshedAt = 0;

async function boundFetch(url: string, init: RequestInit): Promise<Response> {
  const method = init.method ?? "GET";
  const send = async () => {
    const headers = new Headers(init.headers);
    headers.set("DPoP", await dpopProof(method, url));
    return fetch(url, { ...init, headers });
  };
  const response = await send();
  return rememberDpopNonce(url, response) ? send() : response;
}

async function refreshSession(started: number): Promise<boolean> {
  if (refreshing) return refreshing;
  const run = async () => {
    if (refreshedAt > started) return true;
    const response = await boundFetch(`${apiBase}/auth/refresh`, {
      method: "POST",
      credentials: "include",
      headers: { "X-Misty-CSRF": "1" },
    });
    if (response.status === 401 || response.status === 403) return false;
    if (!response.ok)
      throw new Error("Session refresh is temporarily unavailable.");
    refreshedAt = Date.now();
    return true;
  };
  refreshing = (async () =>
    await (typeof navigator !== "undefined" && navigator.locks
      ? navigator.locks.request(`misty-refresh:${apiBase}`, run)
      : run()))().finally(() => {
    refreshing = undefined;
  });
  return refreshing;
}

export async function sessionFetch(
  url: string,
  init: RequestInit = {},
): Promise<Response> {
  const headers = new Headers(init.headers);
  headers.set("X-Misty-CSRF", "1");
  const options = { ...init, credentials: "include" as const, headers };
  const started = Date.now();
  const response = await boundFetch(url, options);
  if (
    response.status !== 401 ||
    signInPaths.some((path) => url === `${apiBase}${path}`)
  )
    return response;
  if (!(await refreshSession(started))) return response;
  return boundFetch(url, options);
}
