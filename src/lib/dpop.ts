const databaseName = "misty-dpop";
const storeName = "keys";
const keyName = "session";
const algorithm = { name: "ECDSA", namedCurve: "P-256" } as const;

let keyPair: Promise<CryptoKeyPair> | undefined;
let publicJwk: Promise<JsonWebKey> | undefined;
const nonces = new Map<string, string>();

function openStore(): Promise<IDBDatabase | undefined> {
  if (typeof indexedDB === "undefined") return Promise.resolve(undefined);
  return new Promise((resolve) => {
    const request = indexedDB.open(databaseName, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(storeName);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => resolve(undefined);
  });
}

function storedKey(database: IDBDatabase): Promise<CryptoKeyPair | undefined> {
  return new Promise((resolve) => {
    const request = database.transaction(storeName, "readonly").objectStore(storeName).get(keyName);
    request.onsuccess = () => resolve(request.result as CryptoKeyPair | undefined);
    request.onerror = () => resolve(undefined);
  });
}

function storeKey(database: IDBDatabase, pair: CryptoKeyPair): Promise<void> {
  return new Promise((resolve) => {
    const transaction = database.transaction(storeName, "readwrite");
    transaction.objectStore(storeName).put(pair, keyName);
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => resolve();
  });
}

async function loadKeyPair(): Promise<CryptoKeyPair> {
  const database = await openStore();
  const stored = database ? await storedKey(database) : undefined;
  if (stored?.privateKey && stored.publicKey) return stored;
  const pair = await crypto.subtle.generateKey(algorithm, false, ["sign", "verify"]);
  if (database) await storeKey(database, pair);
  return pair;
}

function deviceKey(): Promise<CryptoKeyPair> {
  keyPair ??= loadKeyPair().catch((error: unknown) => {
    keyPair = undefined;
    throw error;
  });
  return keyPair;
}

async function deviceJwk(): Promise<JsonWebKey> {
  publicJwk ??= deviceKey()
    .then((pair) => crypto.subtle.exportKey("jwk", pair.publicKey))
    .then(({ kty, crv, x, y }) => ({ kty, crv, x, y }));
  return publicJwk;
}

function base64url(bytes: Uint8Array): string {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function encodeJson(value: unknown): string {
  return base64url(new TextEncoder().encode(JSON.stringify(value)));
}

function target(url: string): URL {
  const base = typeof location === "undefined" ? "http://localhost/" : location.href;
  const parsed = new URL(url, base);
  parsed.search = "";
  parsed.hash = "";
  return parsed;
}

export async function dpopProof(method: string, url: string): Promise<string> {
  const address = target(url);
  const [pair, jwk] = await Promise.all([deviceKey(), deviceJwk()]);
  const claims: Record<string, string | number> = {
    jti: base64url(crypto.getRandomValues(new Uint8Array(18))),
    htm: method.toUpperCase(),
    htu: address.href,
    iat: Math.floor(Date.now() / 1000),
  };
  const nonce = nonces.get(address.origin);
  if (nonce) claims.nonce = nonce;
  const signingInput = `${encodeJson({ typ: "dpop+jwt", alg: "ES256", jwk })}.${encodeJson(claims)}`;
  const signature = await crypto.subtle.sign(
    { name: "ECDSA", hash: "SHA-256" },
    pair.privateKey,
    new TextEncoder().encode(signingInput),
  );
  return `${signingInput}.${base64url(new Uint8Array(signature))}`;
}

export function rememberDpopNonce(url: string, response: Response): boolean {
  const nonce = response.headers.get("DPoP-Nonce");
  if (nonce) nonces.set(target(url).origin, nonce);
  return (
    response.status === 401 &&
    Boolean(nonce) &&
    (response.headers.get("WWW-Authenticate") ?? "").includes('error="use_dpop_nonce"')
  );
}
