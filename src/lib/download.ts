// Download wiring for the DeTars desktop app — FIRST INSTALL only.
//
// Every first-install link goes through get.detars.xyz (Cloudflare Worker in
// workers/get/). The Worker reads the published stable manifest of that platform
// (detars-update-stable.json on the latest GitHub release of rrmars/detars-releases
// for macOS, rrmars/detars-releases-windows-backup for Windows)
// and 302-redirects to that release's versioned installer, e.g.
// DeTars-<version>-arm64.dmg. Visitors see and copy only get.detars.xyz links;
// where the bytes come from (GitHub today) can change in the Worker without
// touching the site. Mainland-China visitors get the bytes from the Worker
// itself; `?via=mirror` / `?via=github` force a route.
//
// THE BACKUP LINK is the one exception: some mainland networks cannot reach one of
// the two addresses Cloudflare gives get.detars.xyz, so it must not use that host.
// It points at a public GitHub mirror, which needs the version in the file name;
// the build reads it from the manifests (the site is rebuilt daily). An older
// version still installs and then updates itself.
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

export const assets = {
  macArm: "mac",
  macIntel: "mac-x64",
  win: "win"
} as const;

const BACKUP_HOST = "https://ghproxy.monkeyray.net/";
const FALLBACK_VERSION = "1.3.3";
const RELEASES: Record<string, { repo: string; file: (version: string) => string }> = {
  [assets.macArm]: { repo: "https://github.com/rrmars/detars-releases/releases", file: (v) => `DeTars-${v}-arm64.dmg` },
  [assets.win]: { repo: "https://github.com/rrmars/detars-releases-windows-backup/releases", file: (v) => `DeTars-${v}-x64.exe` }
};
const versions = new Map<string, Promise<string>>();

function latestVersion(repo: string): Promise<string> {
  const known = versions.get(repo);
  if (known) return known;
  const found = fetch(`${repo}/latest/download/detars-update-stable.json`, { signal: AbortSignal.timeout(20_000) })
    .then(async (res) => {
      const version = res.ok ? (await res.json()).version : undefined;
      if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error(`HTTP ${res.status}, version ${version}`);
      return version as string;
    })
    .catch((error) => {
      console.warn(`[download] ${repo}: ${error}; the backup link stays on ${FALLBACK_VERSION}`);
      return FALLBACK_VERSION;
    });
  versions.set(repo, found);
  return found;
}

/** The backup URL for a get.detars.xyz download, on a host of its own; undefined for any other link. */
export async function backupDl(href: string): Promise<string | undefined> {
  const release = href.startsWith(`${BASE}/`) ? RELEASES[href.slice(BASE.length + 1)] : undefined;
  if (!release) return undefined;
  const version = await latestVersion(release.repo);
  return `${BACKUP_HOST}${release.repo}/download/v${version}/${release.file(version)}`;
}
