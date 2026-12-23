import { CLOUD_HOST } from "@/lib/site";
import { parseServerHost } from "../Setup/setup_link";

export interface ServerLink {
  server: string;
  action: string;
  token: string;
  ownServer: boolean;
}

export function readServerLink(hash: string, path: string): ServerLink | null {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const server = parseServerHost(params.get("server") ?? "");
  const token = (params.get("token") ?? "").trim();
  if (!server || !token) return null;
  const local = /^(localhost|127\.0\.0\.1|\[::1\])(:|$)/.test(server);
  return {
    server,
    action: `${local ? "http" : "https"}://${server}/v1${path}`,
    token,
    ownServer: server === CLOUD_HOST,
  };
}
