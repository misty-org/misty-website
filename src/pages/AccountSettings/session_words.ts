import type { AccountSession } from "./security_api";

const platformNames: Record<string, string> = {
  macos: "macOS",
  windows: "Windows",
  linux: "Linux",
  ios: "iPhone",
  android: "Android",
  web: "Browser",
};

export function sessionName(session: AccountSession) {
  if (session.client === "web") return "Browser";
  if (session.client === "cli") return "Command line";
  return session.name.trim() || platformNames[session.platform] || "Unknown device";
}

export function where(session: AccountSession) {
  if (session.client === "web" || session.client === "cli") return "";
  return session.app_version
    ? `${platformNames[session.platform] ?? "Misty"} app ${session.app_version}`
    : (platformNames[session.platform] ?? "");
}

export function activeWords(at: string, now: number) {
  const then = Date.parse(at);
  if (Number.isNaN(then)) return "";
  const minutes = Math.max(0, Math.floor((now - then) / 60_000));
  if (minutes < 2) return "Active now";
  if (minutes < 60) return `Active ${minutes} minutes ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return hours === 1 ? "Active an hour ago" : `Active ${hours} hours ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return days === 1 ? "Active yesterday" : `Active ${days} days ago`;
  return `Active ${new Date(then).toLocaleDateString(undefined, { month: "short", day: "numeric" })}`;
}
