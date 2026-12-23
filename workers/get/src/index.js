// get.detars.xyz — DeTars download entry point.
//
// Every public download link (website buttons, Homebrew cask, install.sh) goes
// through this host, so the visible link stays on detars.xyz and the backing
// store can change without touching any published link.
//
//   GET /mac              302 → latest macOS arm64 DMG (version from the stable manifest)
//   GET /mac/<version>    302 → that version's DMG (Homebrew pins a version)
//   GET /win              302 → latest Windows x64 setup (its own release repo and manifest)
//   GET /file/<mac|win>/<version>  the installer itself, streamed from GitHub
//   GET /manifest.json    the macOS stable update manifest (cached passthrough)
//   GET /install.sh       one-line installer: curl -fsSL https://get.detars.xyz/install.sh | sh
//
// Route choice: visitors from mainland China (request.cf.country === "CN") get
// /file/..., because GitHub is mostly unreachable there; everyone else GitHub
// directly. `?via=github` or `?via=mirror` overrides. This replaced public GitHub
// mirrors in 2026-12: one vanished, the others broke off or stalled midway through
// a 1.2 GB download. Each redirect is counted in Workers Analytics Engine (dataset
// detars_downloads) when the binding exists; counting never blocks a download.

import INSTALL_SH from "./install.sh";

const MAC_REPO = "https://github.com/rrmars/detars-releases/releases";
const WIN_REPO = "https://github.com/rrmars/detars-releases-windows-backup/releases";
const manifestUrl = (repo) => `${repo}/latest/download/detars-update-stable.json`;
const LATEST = {
  "/mac": { repo: MAC_REPO, platform: "macos", arch: "arm64" },
  "/win": { repo: WIN_REPO, platform: "windows", arch: "x64" }
};
const VERSION_RE = /^\d+\.\d+\.\d+$/;
// Only these assets are ever streamed, so /file cannot serve as an open proxy.
const FILES = {
  mac: (v) => ({ name: `DeTars-${v}-arm64.dmg`, repo: MAC_REPO }),
  win: (v) => ({ name: `DeTars-${v}-x64.exe`, repo: WIN_REPO })
};
const githubUrl = ({ name, repo }, v) => `${repo}/download/v${v}/${name}`;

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

async function streamFile(request, platform, version) {
  const file = FILES[platform](version);
  const headers = new Headers();
  for (const h of ["range", "if-range"]) if (request.headers.has(h)) headers.set(h, request.headers.get(h));
  // no-store: the installers exceed the CDN cache limit, and a cached fetch may drop the range.
  const upstream = await fetch(githubUrl(file, version), { method: request.method, headers, cache: "no-store" });
  if (!upstream.ok && upstream.status !== 416) {
    await upstream.body?.cancel();
    return new Response("Installer not available. See https://detars.xyz/download/\n", { status: upstream.status === 404 ? 404 : 502 });
  }
  const out = new Headers({ "content-disposition": `attachment; filename="${file.name}"`, "cache-control": "no-store" });
  for (const h of ["content-type", "content-length", "content-range", "accept-ranges", "etag", "last-modified"]) {
    if (upstream.headers.has(h)) out.set(h, upstream.headers.get(h));
  }
  return new Response(upstream.body, { status: upstream.status, headers: out });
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
        return redirect(route === "mirror" ? `${url.origin}/file${path}/${manifest.version}` : art.downloadUrl);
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
      return redirect(route === "mirror" ? `${url.origin}/file/mac/${v}` : githubUrl(FILES.mac(v), v));
    }

    const file = path.match(/^\/file\/(mac|win)\/([^/]+)$/);
    if (file && VERSION_RE.test(file[2])) return streamFile(request, file[1], file[2]);

    if (path === "/") return redirect("https://detars.xyz/download/");
    return new Response("Not found. Download DeTars at https://detars.xyz/download/\n", { status: 404 });
  }
};
