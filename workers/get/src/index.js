// get.detars.xyz — DeTars download entry point.
//
// Every public download link (website buttons, Homebrew cask, install.sh) goes
// through this host, so the visible link stays on detars.xyz and the backing
// store can change without touching any published link.
//
//   GET /mac              302 → latest macOS arm64 DMG (version from the stable manifest)
//   GET /mac/<version>    302 → that version's DMG (Homebrew pins a version)
//   GET /win              302 → latest Windows x64 setup (its own release repo and manifest)
//   GET /manifest.json    the macOS stable update manifest (cached passthrough)
//   GET /install.sh       one-line installer: curl -fsSL https://get.detars.xyz/install.sh | sh
//
// Route choice: visitors from mainland China (request.cf.country === "CN") get
// a GitHub mirror, everyone else GitHub directly. `?via=github` or `?via=mirror`
// overrides. Public mirrors vanish without notice (ghfast.top, 2026-12), so the
// first one in MIRRORS that serves a byte of the installer is used. Each redirect is counted in Workers Analytics Engine
// (dataset detars_downloads) when the binding exists; counting never blocks a
// download.

import INSTALL_SH from "./install.sh";

const MAC_REPO = "https://github.com/rrmars/detars-releases/releases";
const WIN_REPO = "https://github.com/rrmars/detars-releases-windows-backup/releases";
const manifestUrl = (repo) => `${repo}/latest/download/detars-update-stable.json`;
const MIRRORS = ["https://ghproxy.monkeyray.net/", "https://hk.gh-proxy.org/", "https://hk.gh-proxy.com/"];
const MIRROR_PROBE_MS = 5000;
const LATEST = {
  "/mac": { repo: MAC_REPO, platform: "macos", arch: "arm64" },
  "/win": { repo: WIN_REPO, platform: "windows", arch: "x64" }
};
const VERSION_RE = /^\d+\.\d+\.\d+$/;

async function loadManifest(repo) {
  const res = await fetch(manifestUrl(repo), { cf: { cacheTtl: 300, cacheEverything: true } });
  if (!res.ok) throw new Error(`manifest HTTP ${res.status}`);
  return res.json();
}

function pickRoute(request, url) {
  const via = url.searchParams.get("via");
  if (via === "github" || via === "mirror") return via;
  return request.cf?.country === "CN" ? "mirror" : "github";
}

async function mirrorServes(url) {
  try {
    const res = await fetch(url, { headers: { range: "bytes=0-0" }, signal: AbortSignal.timeout(MIRROR_PROBE_MS) });
    await res.body?.cancel();
    // A mirror's own landing or error page also answers 200, as HTML.
    return res.ok && !res.headers.get("content-type")?.includes("text/html");
  } catch {
    return false;
  }
}

async function withRoute(target, route) {
  if (route !== "mirror") return target;
  for (const prefix of MIRRORS) if (await mirrorServes(prefix + target)) return prefix + target;
  return MIRRORS[0] + target; // the probe runs from Cloudflare, so a visitor may still get through
}

function record(env, request, path, route, version) {
  try {
    env.DOWNLOADS?.writeDataPoint({
      blobs: [path, route, version ?? "", request.cf?.country ?? "", request.headers.get("user-agent")?.slice(0, 120) ?? ""],
      indexes: [path]
    });
  } catch {
    // counting is best-effort
  }
}

function redirect(location) {
  return new Response(null, { status: 302, headers: { location, "cache-control": "no-store" } });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/install.sh") {
      record(env, request, path, "script", null);
      return new Response(INSTALL_SH, {
        headers: { "content-type": "text/x-shellscript; charset=utf-8", "cache-control": "public, max-age=300" }
      });
    }

    if (path === "/manifest.json") {
      try {
        const manifest = await loadManifest(MAC_REPO);
        return Response.json(manifest, { headers: { "cache-control": "public, max-age=300" } });
      } catch {
        return redirect(manifestUrl(MAC_REPO));
      }
    }

    const latest = Object.hasOwn(LATEST, path) ? LATEST[path] : undefined;
    if (latest) {
      const route = pickRoute(request, url);
      try {
        const manifest = await loadManifest(latest.repo);
        const art = manifest.artifacts.find((a) => a.platform === latest.platform && a.arch === latest.arch);
        if (!art) throw new Error(`no ${latest.platform} ${latest.arch} artifact`);
        record(env, request, path, route, manifest.version);
        return redirect(await withRoute(art.downloadUrl, route));
      } catch {
        record(env, request, path, "fallback", null);
        return redirect(`${latest.repo}/latest`);
      }
    }

    const pinned = path.match(/^\/mac\/v?([^/]+)$/);
    if (pinned && VERSION_RE.test(pinned[1])) {
      const v = pinned[1];
      const route = pickRoute(request, url);
      record(env, request, "/mac/<version>", route, v);
      return redirect(await withRoute(`${MAC_REPO}/download/v${v}/DeTars-${v}-arm64.dmg`, route));
    }

    if (path === "/") return redirect("https://detars.xyz/download/");
    return new Response("Not found. Download DeTars at https://detars.xyz/download/\n", { status: 404 });
  }
};
