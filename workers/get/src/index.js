// get.detars.xyz — DeTars download entry point.
//
// Every public download link (website buttons, Homebrew cask, install.sh) goes
// through this host, so the visible link stays on detars.xyz and the backing
// store can change without touching any published link.
//
//   GET /mac              302 → latest macOS arm64 DMG (version from the stable manifest)
//   GET /mac/<version>    302 → that version's DMG (Homebrew pins a version)
//   GET /manifest.json    the stable update manifest (cached passthrough)
//   GET /install.sh       one-line installer: curl -fsSL https://get.detars.xyz/install.sh | sh
//
// Route choice: visitors from mainland China (request.cf.country === "CN") get
// the ghfast mirror prefix, everyone else GitHub directly. `?via=github` or
// `?via=mirror` overrides. Each redirect is counted in Workers Analytics Engine
// (dataset detars_downloads) when the binding exists; counting never blocks a
// download.

import INSTALL_SH from "./install.sh";

const REPO = "rrmars/detars-releases";
const GITHUB_DOWNLOAD = `https://github.com/${REPO}/releases/download`;
const MANIFEST_URL = `https://github.com/${REPO}/releases/latest/download/detars-update-stable.json`;
const MIRROR_PREFIX = "https://ghfast.top/";
const RELEASES_PAGE = `https://github.com/${REPO}/releases/latest`;
const VERSION_RE = /^\d+\.\d+\.\d+$/;

async function loadManifest() {
  const res = await fetch(MANIFEST_URL, { cf: { cacheTtl: 300, cacheEverything: true } });
  if (!res.ok) throw new Error(`manifest HTTP ${res.status}`);
  return res.json();
}

function pickRoute(request, url) {
  const via = url.searchParams.get("via");
  if (via === "github" || via === "mirror") return via;
  return request.cf?.country === "CN" ? "mirror" : "github";
}

function withRoute(target, route) {
  return route === "mirror" ? `${MIRROR_PREFIX}${target}` : target;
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
        const manifest = await loadManifest();
        return Response.json(manifest, { headers: { "cache-control": "public, max-age=300" } });
      } catch {
        return redirect(MANIFEST_URL);
      }
    }

    if (path === "/mac") {
      const route = pickRoute(request, url);
      try {
        const manifest = await loadManifest();
        const art = manifest.artifacts.find((a) => a.platform === "macos" && a.arch === "arm64");
        if (!art) throw new Error("no macos arm64 artifact");
        record(env, request, path, route, manifest.version);
        return redirect(withRoute(art.downloadUrl, route));
      } catch {
        record(env, request, path, "fallback", null);
        return redirect(RELEASES_PAGE);
      }
    }

    const pinned = path.match(/^\/mac\/v?([^/]+)$/);
    if (pinned && VERSION_RE.test(pinned[1])) {
      const v = pinned[1];
      const route = pickRoute(request, url);
      record(env, request, "/mac/<version>", route, v);
      return redirect(withRoute(`${GITHUB_DOWNLOAD}/v${v}/DeTars-${v}-arm64.dmg`, route));
    }

    if (path === "/") return redirect("https://detars.xyz/download/");
    return new Response("Not found. Download DeTars at https://detars.xyz/download/\n", { status: 404 });
  }
};
