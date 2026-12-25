// Creates the people in chats.mjs on the dev server, with their workspaces and chats.
//   node scripts/demo/seed.mjs
// The server lets its first account in and emails everyone after that a link to confirm. Run this again once
// they have: it signs in, and skips people whose chats are there. Passwords are saved outside the repositories.
import { createHash, generateKeyPairSync, randomBytes, randomUUID, sign } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { people } from "./chats.mjs";

const SERVER = "http://localhost:8081/v1";
const PUBLIC = "https://dev-api.mistysys.com/v1"; // What the server signs for, wherever it is reached.
const PASSWORDS = join(dirname(fileURLToPath(import.meta.url)), "../../../.demo-accounts.json");

const encode = (value) => Buffer.from(JSON.stringify(value)).toString("base64url");

/** Talks to the server as one person. Every request is signed with a key made for the session. */
function session() {
  const { privateKey, publicKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
  const { kty, crv, x, y } = publicKey.export({ format: "jwk" });
  let access = "";
  let nonce = "";
  const proof = (method, path) => {
    const head = encode({ alg: "ES256", typ: "dpop+jwt", jwk: { kty, crv, x, y } });
    const body = encode({
      jti: randomBytes(18).toString("base64url"), htm: method, htu: PUBLIC + path, iat: Math.floor(Date.now() / 1000),
      ...(access && { ath: createHash("sha256").update(access).digest("base64url") }),
      ...(nonce && { nonce }),
    });
    const signature = sign("sha256", Buffer.from(`${head}.${body}`), { key: privateKey, dsaEncoding: "ieee-p1363" });
    return `${head}.${body}.${signature.toString("base64url")}`;
  };
  return async function call(method, path, body, again = true) {
    const response = await fetch(SERVER + path, {
      method,
      headers: {
        "Content-Type": "application/json", "X-Misty-CSRF": "1", "X-Misty-Token-Transport": "bearer",
        DPoP: proof(method, path), ...(access && { Authorization: `DPoP ${access}` }),
      },
      body: body && JSON.stringify(body),
    });
    nonce = response.headers.get("DPoP-Nonce") ?? nonce;
    const text = await response.text();
    if (response.status === 401 && again && text.includes("nonce")) return call(method, path, body, false);
    if (!response.ok) throw new Error(`${method} ${path}: ${response.status} ${text}`);
    access = response.headers.get("X-Misty-Access-Token") ?? access;
    return text ? JSON.parse(text) : undefined;
  };
}

const MINUTE = 60_000;
const passwords = existsSync(PASSWORDS) ? JSON.parse(readFileSync(PASSWORDS, "utf8")) : {};

/** One message and its reply, the way the app saves them. */
function turnOf(user, workspace, chat, [prompt, reply], started) {
  const id = randomUUID();
  const at = (seconds) => new Date(started + seconds * 1000).toISOString();
  const events = [
    { kind: "running", payload: { provider: chat.engine } },
    { kind: "message", payload: { item_id: `reply-${id}`, text: reply } },
    { kind: "completed", payload: {} },
  ].map((event, index) => ({ run_id: id, seq: index + 1, timestamp: at(index * 3 + 1), ...event }));
  return {
    id,
    state: "completed",
    started_at: at(0),
    document: {
      run: { id, owner_user_id: user, session_id: chat.id, workspace_id: workspace, prompt, created_at: at(0) },
      events, nextSeq: events.length + 1, status: "completed",
    },
  };
}

for (const person of people) {
  const { name, username, email } = person;
  passwords[email] ??= `${randomBytes(12).toString("base64url")}-a1`;
  writeFileSync(PASSWORDS, `${JSON.stringify(passwords, null, 2)}\n`, { mode: 0o600 });

  const call = session();
  const password = passwords[email];
  const known = await call("POST", "/login", { email, password }).catch(() => undefined);
  if (!known) await call("POST", "/register", { name, username, email, password });
  const user = (await call("GET", "/me").catch(() => undefined))?.id;
  if (!user) {
    console.log(`${email}: open the confirmation email, then run this again`);
    continue;
  }
  if ((await call("GET", "/me/agent-sessions")).sessions?.length) {
    console.log(`${email}: already set up`);
    continue;
  }

  // The newest chat is first in the list, so later ones are given earlier times.
  let time = Date.now() - 20 * MINUTE;
  const workspaces = [];
  for (const workspace of person.workspaces) {
    const id = `local-${randomUUID()}`;
    workspaces.push({ id, name: workspace.name, status: "in-progress", lastActivityAt: time, visitedAt: time });
    for (const each of workspace.chats) {
      const chat = { ...each, id: `sess_${randomUUID()}` };
      await call("PUT", "/me/agent-sessions", {
        id: chat.id, workspace_id: id, device_id: person.computer, engine_id: chat.engine, title: chat.title,
        status: "idle", expected_revision: 0,
      });
      const turns = chat.turns.map((turn, index) => turnOf(user, id, chat, turn, time + index * 2 * MINUTE));
      await call("PUT", `/me/agent-sessions/${chat.id}/turns`, { turns });
      time -= 95 * MINUTE;
    }
  }
  const { revision } = await call("GET", "/me/work-sync");
  await call("PUT", "/me/work-sync", { expected_revision: revision, workspaces });

  const saved = (await call("GET", "/me/agent-sessions")).sessions;
  console.log(`${email}: ${workspaces.map((one) => one.name).join(", ")} with ${saved.length} chats`);
}
