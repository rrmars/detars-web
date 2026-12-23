// Download wiring for the DeTars desktop app — FIRST INSTALL only.
//
// Every first-install link goes through get.detars.xyz (Cloudflare Worker in
// workers/get/). The Worker reads the published stable manifest of that platform
// (detars-update-stable.json on the latest GitHub release of rrmars/detars-releases
// for macOS, rrmars/detars-releases-windows-backup for Windows)
// and 302-redirects to that release's versioned installer, e.g.
// DeTars-<version>-arm64.dmg. Visitors see and copy only get.detars.xyz links;
// where the bytes come from (GitHub today) can change in the Worker without
// touching the site. Mainland-China visitors are routed to the mirror by the
// Worker itself; `?via=mirror` / `?via=github` force a route.
//
// From 2026-12-11 the release pipeline no longer uploads version-less alias
// copies (DeTars-mac-arm64.dmg), so links must not point at
// releases/latest/download/<alias> any more.
//
// IN-APP UPDATES do not use these links: the app reads the same manifest itself
// and verifies the artifact sha256 (momoclaw/scripts/release-desktop.ts).
//
// Availability is tracked PER PLATFORM: Apple silicon and Windows x64 are published today.
// Add a Worker route before flipping another platform on.

export const availability = {
  macArm: true,
  macIntel: false,
  win: true
} as const;

/** True once at least one platform is downloadable. */
export const anyAvailable = Object.values(availability).some(Boolean);

const BASE = "https://get.detars.xyz";

export const dl = (asset: string): string => `${BASE}/${asset}`;

/** The backup-route URL for a get.detars.xyz download, or undefined for any other link. */
export const mirrorDl = (href: string): string | undefined =>
  href.startsWith(`${BASE}/`) ? `${href}?via=mirror` : undefined;

export const assets = {
  macArm: "mac",
  macIntel: "mac-x64",
  win: "win"
} as const;
