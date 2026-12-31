import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("@/lib/apiBase", () => ({ apiBase: "/api" }));

const auth = vi.hoisted(() => ({
  user: null as { id: string; name: string; email: string } | null,
  sessionReady: true,
  logout: vi.fn(),
  setUser: vi.fn(),
  refreshSession: vi.fn(),
}));

vi.mock("@/AuthContext", () => ({ useAuth: () => auth }));

import { NoticeViewport } from "@misty-ui/desktop";

import { AccountSettingsDialog } from "@/pages/AccountSettings";
import type { MeResponse } from "@/pages/AccountSettings/api";
import type { AccountSession } from "@/pages/AccountSettings/securityApi";
import { activeWords, sessionName } from "@/pages/AccountSettings/sessionWords";
import { useUserStore } from "@/store/userStore";

const me: MeResponse = {
  id: "user-1",
  username: "maya",
  email: "maya@misty.dev",
  provider: "misty",
  created_at: "2026-02-03T12:00:00Z",
};

const backupCodes = Array.from({ length: 10 }, (_, index) => `AAAA-BBBB-CCCC-000${index}`);

function session(patch: Partial<AccountSession>): AccountSession {
  return {
    id: "s-1",
    name: "Misty",
    client: "web",
    platform: "web",
    app_version: "",
    second_factor: false,
    created_at: "2026-12-01T12:00:00Z",
    last_used_at: new Date().toISOString(),
    expires_at: "2027-03-01T12:00:00Z",
    current: false,
    ...patch,
  };
}

const sessions = [
  session({ id: "here", current: true }),
  session({ id: "mac", name: "Misty on Studio", client: "desktop", platform: "macos", app_version: "1.4.0" }),
  session({ id: "phone", name: "Misty on Pocket", client: "phone", platform: "ios" }),
];

type Route = (init: RequestInit | undefined) => Response | Promise<Response>;

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

function serve(routes: Record<string, Route>) {
  const all: Record<string, Route> = {
    "/api/me/invite-code": () => json({ code: "INVITE9" }),
    "/api/me/sessions": () => json({ sessions }),
    ...routes,
  };
  const fetch = vi.fn((input: RequestInfo | URL, init?: RequestInit) => {
    const route = all[`${init?.method ?? "GET"} ${String(input)}`] ?? all[String(input)];
    return Promise.resolve(route ? route(init) : json({}, 503));
  });
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

function bodyOf(init: RequestInit | undefined) {
  return JSON.parse(String(init?.body ?? "{}")) as Record<string, string>;
}

function renderSettings(account: MeResponse = me) {
  useUserStore.getState().setMe(account);
  const router = createMemoryRouter([{ path: "*", element: <AccountSettingsDialog open onOpenChange={vi.fn()} /> }]);
  render(
    <>
      <RouterProvider router={router} />
      <NoticeViewport />
    </>,
  );
}

beforeEach(() => {
  auth.user = { id: me.id, name: me.username, email: me.email };
  useUserStore.getState().clear();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("two-factor on the website", () => {
  it("turns it on with a scanned key and shows the backup codes once", async () => {
    let confirmed = "";
    serve({
      "POST /api/me/second-factor": () =>
        json({ secret: "JBSWY3DPEHPK3PXP", uri: "otpauth://totp/Misty:maya?secret=JBSWY3DPEHPK3PXP&issuer=Misty" }),
      "POST /api/me/second-factor/confirm": (init) => {
        confirmed = bodyOf(init).code;
        return json({ backup_codes: backupCodes, signed_out: 2 });
      },
    });
    renderSettings();
    fireEvent.click(await screen.findByRole("button", { name: "Turn on…" }));
    const dialog = await screen.findByRole("dialog", { name: "Turn on two-factor" });
    expect(await within(dialog).findByRole("img", { name: "Scan with your authenticator app" })).toBeInTheDocument();
    expect(within(dialog).getByText("JBSW Y3DP EHPK 3PXP")).toBeInTheDocument();
    const turnOn = within(dialog).getByRole("button", { name: "Turn on" });
    expect(turnOn).toBeDisabled();
    fireEvent.change(within(dialog).getByLabelText("Code"), { target: { value: "123 456" } });
    fireEvent.click(turnOn);
    const codes = await screen.findByRole("dialog", { name: "Backup codes" });
    expect(confirmed).toBe("123456");
    expect(within(codes).getByText(backupCodes[3])).toBeInTheDocument();
    expect(await screen.findByText(/2 other sessions were signed out/)).toBeInTheDocument();
    expect(useUserStore.getState().me?.second_factor).toBe(true);
    const done = within(codes).getByRole("button", { name: "Done" });
    expect(done).toBeDisabled();
    fireEvent.click(within(codes).getByLabelText("I saved these codes somewhere safe"));
    fireEvent.click(done);
    await waitFor(() => expect(screen.queryByRole("dialog", { name: "Backup codes" })).not.toBeInTheDocument());
    expect(screen.getByRole("button", { name: "Turn off…" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Make new codes…" })).toBeInTheDocument();
  });

  it("says when the code is wrong", async () => {
    serve({
      "POST /api/me/second-factor": () => json({ secret: "JBSWY3DPEHPK3PXP", uri: "otpauth://totp/Misty:maya" }),
      "POST /api/me/second-factor/confirm": () => json({ code: "wrong_code" }, 400),
    });
    renderSettings();
    fireEvent.click(await screen.findByRole("button", { name: "Turn on…" }));
    const dialog = await screen.findByRole("dialog", { name: "Turn on two-factor" });
    fireEvent.change(await within(dialog).findByLabelText("Code"), { target: { value: "000000" } });
    fireEvent.click(within(dialog).getByRole("button", { name: "Turn on" }));
    expect(await within(dialog).findByText("That code didn't work. Try the newest one.")).toBeInTheDocument();
    expect(useUserStore.getState().me?.second_factor).toBeUndefined();
  });

  it("makes new backup codes after a code", async () => {
    let sent = "";
    serve({
      "POST /api/me/second-factor/backup-codes": (init) => {
        sent = bodyOf(init).code;
        return json({ backup_codes: backupCodes });
      },
    });
    renderSettings({ ...me, second_factor: true });
    fireEvent.click(await screen.findByRole("button", { name: "Make new codes…" }));
    const dialog = await screen.findByRole("dialog", { name: "Make new backup codes?" });
    fireEvent.change(within(dialog).getByRole("textbox"), { target: { value: " 654321 " } });
    fireEvent.click(within(dialog).getByRole("button", { name: "Make new codes" }));
    const codes = await screen.findByRole("dialog", { name: "Backup codes" });
    expect(sent).toBe("654321");
    expect(within(codes).getByText(backupCodes[0])).toBeInTheDocument();
  });

  it("turns it off only with a code", async () => {
    serve({ "DELETE /api/me/second-factor": () => new Response(null, { status: 204 }) });
    renderSettings({ ...me, second_factor: true });
    fireEvent.click(await screen.findByRole("button", { name: "Turn off…" }));
    const dialog = await screen.findByRole("dialog", { name: "Turn off two-factor?" });
    const turnOff = within(dialog).getByRole("button", { name: "Turn off" });
    expect(turnOff).toBeDisabled();
    fireEvent.change(within(dialog).getByRole("textbox"), { target: { value: "AAAA-BBBB-CCCC-0001" } });
    fireEvent.click(turnOff);
    await waitFor(() => expect(useUserStore.getState().me?.second_factor).toBe(false));
    expect(await screen.findByRole("button", { name: "Turn on…" })).toBeInTheDocument();
  });
});

describe("sessions on the website", () => {
  it("lists every session with this device marked", async () => {
    serve({});
    renderSettings();
    expect(await screen.findByText("This device")).toBeInTheDocument();
    expect(screen.getByText("Browser")).toBeInTheDocument();
    expect(screen.getByText("Misty on Studio")).toBeInTheDocument();
    expect(screen.getByText("macOS app 1.4.0, active now")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Sign out" })).toHaveLength(2);
  });

  it("signs out one session after asking", async () => {
    let ended = false;
    serve({
      "DELETE /api/me/sessions/mac": () => {
        ended = true;
        return new Response(null, { status: 204 });
      },
    });
    renderSettings();
    await screen.findByText("Misty on Studio");
    fireEvent.click(screen.getAllByRole("button", { name: "Sign out" })[0]);
    const dialog = await screen.findByRole("dialog", { name: "Sign out of Misty on Studio?" });
    fireEvent.click(within(dialog).getByRole("button", { name: "Sign out" }));
    await waitFor(() => expect(ended).toBe(true));
    expect(await screen.findByText("Misty on Studio was signed out.")).toBeInTheDocument();
  });

  it("signs out every other session after asking", async () => {
    let ended = false;
    serve({
      "POST /api/me/sessions/sign-out-others": () => {
        ended = true;
        return json({ signed_out: 2 });
      },
    });
    renderSettings();
    fireEvent.click(await screen.findByRole("button", { name: "Sign out all…" }));
    const dialog = await screen.findByRole("dialog", { name: "Sign out of 2 other sessions?" });
    fireEvent.click(within(dialog).getByRole("button", { name: "Sign out" }));
    await waitFor(() => expect(ended).toBe(true));
    expect(await screen.findByText("2 other sessions were signed out.")).toBeInTheDocument();
  });

  it("says when the sessions can't load", async () => {
    serve({ "/api/me/sessions": () => json({}, 500) });
    renderSettings();
    expect(await screen.findByText("Something went wrong. Try again.")).toBeInTheDocument();
  });

  it("names sessions and how long ago they were used", () => {
    const now = Date.parse("2026-12-11T12:00:00Z");
    expect(sessionName(session({ client: "cli", name: "" }))).toBe("Command line");
    expect(sessionName(session({ client: "desktop", name: "", platform: "windows" }))).toBe("Windows");
    expect(activeWords("2026-12-11T11:30:00Z", now)).toBe("Active 30 minutes ago");
    expect(activeWords("2026-12-10T11:00:00Z", now)).toBe("Active yesterday");
    expect(activeWords("not a date", now)).toBe("");
  });
});
