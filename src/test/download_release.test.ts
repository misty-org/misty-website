import { afterEach, describe, expect, it, vi } from "vitest";

import { detectDownloadPlatform } from "@/pages/Download/detect_platform";
import { toRelease } from "@/pages/Download/releases";

function onNavigator(fields: Record<string, unknown>) {
  vi.stubGlobal("navigator", { userAgent: "", platform: "", maxTouchPoints: 0, ...fields });
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("detectDownloadPlatform", () => {
  it("recognises a Mac", () => {
    onNavigator({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_5)", platform: "MacIntel" });
    expect(detectDownloadPlatform()).toBe("macOS");
  });

  it("recognises Windows", () => {
    onNavigator({ userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)", platform: "Win32" });
    expect(detectDownloadPlatform()).toBe("Windows");
  });

  it("prefers the client hints platform", () => {
    onNavigator({ userAgent: "Mozilla/5.0", userAgentData: { platform: "macOS" } });
    expect(detectDownloadPlatform()).toBe("macOS");
  });

  it("offers nothing to phones and tablets", () => {
    onNavigator({ userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)", platform: "iPhone" });
    expect(detectDownloadPlatform()).toBeUndefined();
    onNavigator({ userAgent: "Mozilla/5.0 (Linux; Android 14)", platform: "Linux armv8l" });
    expect(detectDownloadPlatform()).toBeUndefined();
  });

  it("treats an iPad asking for the desktop site as a tablet", () => {
    onNavigator({ userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)", platform: "MacIntel", maxTouchPoints: 5 });
    expect(detectDownloadPlatform()).toBeUndefined();
  });

  it("names no platform for Linux or an unknown system", () => {
    onNavigator({ userAgent: "Mozilla/5.0 (X11; Linux x86_64)", platform: "Linux x86_64" });
    expect(detectDownloadPlatform()).toBeUndefined();
  });

  it("names no platform when the browser won't say", () => {
    vi.stubGlobal("navigator", {
      get userAgent(): string {
        throw new Error("blocked");
      },
    });
    expect(detectDownloadPlatform()).toBeUndefined();
  });
});

const asset = (name: string, size = 120_000_000) => ({
  name,
  size,
  browser_download_url: `https://github.com/misty-org/misty/releases/download/v1/${name}`,
});

const github = {
  tag_name: "misty-0.9.0",
  name: "Misty 0.9.0",
  html_url: "https://github.com/misty-org/misty/releases/tag/misty-0.9.0",
  published_at: "2026-11-20T10:00:00Z",
  prerelease: false,
  draft: false,
  body_html: "  <p>Notes</p>  ",
  assets: [],
};

describe("toRelease", () => {
  it("keeps the installers and names their platform, architecture, package and size", () => {
    const release = toRelease({
      ...github,
      assets: [
        asset("Misty_0.9.0_aarch64.dmg"),
        asset("Misty_0.9.0_x64.dmg"),
        asset("Misty_0.9.0_universal.pkg"),
        asset("Misty_0.9.0_x64-setup.exe", 800_000),
        asset("Misty_0.9.0_arm64.msi"),
        asset("misty_0.9.0_amd64.AppImage"),
        asset("misty_0.9.0_amd64.deb", 400),
        asset("misty-linux.rpm"),
        asset("Misty-darwin.zip"),
        asset("Misty.app.tar.gz"),
        asset("Misty_0.9.0_x64-setup.nsis.zip"),
        asset("Misty_0.9.0_x64.msi.zip"),
        asset("latest.json"),
        asset("checksums.zip"),
      ],
    });

    expect(release.version).toBe("0.9.0");
    expect(release.publishedAt).toEqual(new Date("2026-11-20T10:00:00Z"));
    expect(release.notesHtml).toBe("<p>Notes</p>");
    expect(release.notesUrl).toBe(github.html_url);
    expect(release.builds.map(({ platform, architecture, packageType, size }) => [platform, architecture, packageType, size])).toEqual([
      ["macOS", "Apple Silicon", "DMG", "120 MB"],
      ["macOS", "Intel", "DMG", "120 MB"],
      ["macOS", "Universal", "PKG", "120 MB"],
      ["Windows", "x64", "EXE", "800 KB"],
      ["Windows", "ARM64", "MSI", "120 MB"],
      ["Linux", "x64", "AppImage", "120 MB"],
      ["Linux", "x64", "DEB", "1 KB"],
      ["Linux", "", "RPM", "120 MB"],
      ["macOS", "", "ZIP", "120 MB"],
    ]);
    expect(release.builds[0].href).toMatch(/Misty_0\.9\.0_aarch64\.dmg$/);
  });

  it("copes with a release that has no date or notes yet", () => {
    const release = toRelease({ ...github, tag_name: "v1.0.0", published_at: null, body_html: undefined, prerelease: true });
    expect(release.version).toBe("v1.0.0");
    expect(release.publishedAt).toBeNull();
    expect(release.notesHtml).toBe("");
    expect(release.prerelease).toBe(true);
    expect(release.builds).toEqual([]);
  });
});
