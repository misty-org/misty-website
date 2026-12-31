import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import "@misty-ui/desktop";

// Loading the whole library takes seconds, so it happens once, before the tests' timers start.
// A mock's result outlives resetModules.
vi.mock("@misty-ui/desktop", (original) => original());

const asset = (name: string) => ({
  name,
  size: 150_000_000,
  browser_download_url: `https://github.com/misty-org/misty/releases/download/x/${name}`,
});

const stable = {
  tag_name: "misty-0.9.0",
  name: "Misty 0.9.0",
  html_url: "https://github.com/misty-org/misty/releases/tag/misty-0.9.0",
  published_at: "2026-11-20T10:00:00Z",
  prerelease: false,
  draft: false,
  body_html: "<p>Faster sign-in</p>",
  assets: [asset("Misty_0.9.0_aarch64.dmg"), asset("Misty_0.9.0_x64.dmg"), asset("Misty_0.9.0_x64-setup.exe")],
};

const preview = {
  ...stable,
  tag_name: "misty-1.0.0-beta.1",
  html_url: "https://github.com/misty-org/misty/releases/tag/misty-1.0.0-beta.1",
  published_at: null,
  prerelease: true,
  body_html: "",
  assets: [asset("Misty_1.0.0_universal-mac.zip")],
};

const draft = { ...stable, tag_name: "misty-2.0.0", draft: true };

function answer(body: unknown, ok = true) {
  const fetch = vi.fn<typeof globalThis.fetch>(() => Promise.resolve(new Response(JSON.stringify(body), { status: ok ? 200 : 403 })));
  vi.stubGlobal("fetch", fetch);
  return fetch;
}

function onPlatform(userAgent: string, platform: string) {
  vi.stubGlobal("navigator", { userAgent, platform, maxTouchPoints: 0 });
}

async function renderDownload() {
  const { default: Download } = await import("@/pages/Download");
  return render(
    <MemoryRouter>
      <Download />
    </MemoryRouter>,
  );
}

async function renderCta() {
  const { DownloadCtaButton } = await import("@/pages/Home/components/HomeCtaButtons");
  return render(
    <MemoryRouter>
      <DownloadCtaButton />
    </MemoryRouter>,
  );
}

beforeEach(() => {
  vi.resetModules();
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("the download page", () => {
  it("lists every release with the latest stable one open", async () => {
    const fetch = answer([preview, draft, stable]);
    await renderDownload();

    expect(await screen.findByRole("link", { name: "Download Misty 0.9.0 for macOS, Apple Silicon (DMG)" })).toHaveAttribute(
      "href",
      stable.assets[0].browser_download_url,
    );
    expect(screen.getByRole("link", { name: "Download Misty 0.9.0 for macOS, Intel (DMG)" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Download Misty 0.9.0 for Windows, x64 (EXE)" })).toBeInTheDocument();
    expect(screen.getByText("Latest")).toBeInTheDocument();
    expect(screen.getByText("Pre-release")).toBeInTheDocument();
    expect(screen.queryByText("2.0.0")).not.toBeInTheDocument();
    expect(String(fetch.mock.calls[0][0])).toBe("https://api.github.com/repos/misty-org/misty/releases?per_page=30");

    fireEvent.click(screen.getByRole("button", { name: "Release notes" }));
    expect(await screen.findByText("Faster sign-in")).toBeInTheDocument();
  });

  it("links a release without notes to GitHub", async () => {
    answer([preview]);
    await renderDownload();
    expect(await screen.findByRole("link", { name: "View on GitHub" })).toHaveAttribute("href", preview.html_url);
    expect(screen.getByRole("link", { name: "Download Misty 1.0.0-beta.1 for macOS, Universal (ZIP)" })).toBeInTheDocument();
    expect(screen.getAllByText("Coming soon")).toHaveLength(1);
  });

  it("says when a release has nothing for a supported platform", async () => {
    answer([{ ...stable, assets: [asset("Misty_0.9.0_x64-setup.exe")] }]);
    await renderDownload();
    expect(await screen.findByText("Not in this release")).toBeInTheDocument();
  });

  it("says there are no releases yet", async () => {
    answer([draft]);
    await renderDownload();
    expect(await screen.findByRole("button", { name: "No releases yet" })).toBeInTheDocument();
    expect(screen.getAllByText("Coming soon")).toHaveLength(2);
  });

  it("points to GitHub when the releases can't be read", async () => {
    answer({ message: "rate limited" }, false);
    await renderDownload();
    expect(await screen.findByRole("link", { name: "Releases on GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/misty-org/misty/releases",
    );
  });

  it("points to GitHub when the network fails", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new Error("offline"))));
    await renderDownload();
    expect(await screen.findByRole("link", { name: "Releases on GitHub" })).toBeInTheDocument();
  });

  it("asks GitHub once however many parts of the site want the releases", async () => {
    const fetch = answer([stable]);
    const { default: Download } = await import("@/pages/Download");
    const { unmount } = render(
      <MemoryRouter>
        <Download />
        <Download />
      </MemoryRouter>,
    );
    unmount();
    await renderDownload();
    await screen.findAllByText("0.9.0");
    expect(fetch).toHaveBeenCalledTimes(1);
  });
});

describe("the download button", () => {
  it("downloads the Mac disk image straight away on a Mac", async () => {
    onPlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5)", "MacIntel");
    answer([stable]);
    await renderCta();
    const link = await screen.findByRole("link", { name: "Download Misty for macOS" });
    expect(link).toHaveAttribute("href", stable.assets[0].browser_download_url);
    expect(within(link).getByText("Download for macOS")).toBeInTheDocument();
  });

  it("takes any build for the platform when there is no disk image", async () => {
    onPlatform("Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Win32");
    answer([stable]);
    await renderCta();
    expect(await screen.findByRole("link", { name: "Download Misty for Windows" })).toHaveAttribute(
      "href",
      stable.assets[2].browser_download_url,
    );
  });

  it("names a supported platform before the releases arrive", async () => {
    onPlatform("Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5)", "MacIntel");
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})));
    await renderCta();
    expect(screen.getByRole("link", { name: "Download for macOS" })).toHaveAttribute("href", "/download");
  });

  it("sends an unsupported platform to the download page", async () => {
    onPlatform("Mozilla/5.0 (Windows NT 10.0; Win64; x64)", "Win32");
    answer([{ ...stable, assets: [asset("Misty_0.9.0_aarch64.dmg")] }]);
    await renderCta();
    await waitFor(() => expect(fetch).toHaveBeenCalled());
    expect(await screen.findByRole("link", { name: "Download Misty" })).toHaveAttribute("href", "/download");
  });

  it("offers the download page to phones", async () => {
    onPlatform("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)", "iPhone");
    answer([stable]);
    await renderCta();
    expect(await screen.findByRole("link", { name: "Download Misty" })).toHaveAttribute("href", "/download");
  });
});
