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
//   GET /manifest-win.json  the same for Windows
//   GET /install.sh       one-line installer: curl -fsSL https://get.detars.xyz/install.sh | sh
//   GET /install.ps1      the same for Windows: irm https://get.detars.xyz/install.ps1 | iex
//
// Route choice: visitors from mainland China (request.cf.country === "CN") get
// /file/..., because GitHub is mostly unreachable there; everyone else GitHub
// directly. `?via=github` or `?via=mirror` overrides. This replaced public GitHub
// mirrors in 2026-12: one vanished, the others broke off or stalled midway through
// a 1.2 GB download. From some Cloudflare locations GitHub often does not answer,
// so /file retries quickly and only then sends the visitor to a public mirror.
// Each redirect is counted in Workers Analytics Engine (dataset
// detars_downloads) when the binding exists; counting never blocks a download.

import INSTALL_SH from "./install.sh";
import INSTALL_PS1 from "./install.ps1";

const MAC_REPO = "https://github.com/rrmars/detars-releases/releases";
const WIN_REPO = "https://github.com/rrmars/detars-releases-windows-backup/releases";
const manifestUrl = (repo) => `${repo}/latest/download/detars-update-stable.json`;
const LATEST = {
  "/mac": { repo: MAC_REPO, platform: "macos", arch: "arm64" },
  "/win": { repo: WIN_REPO, platform: "windows", arch: "x64" }
};
// Last resort of /file. They break off now and then, but support resume.
const MIRRORS = ["https://ghproxy.monkeyray.net/", "https://hk.gh-proxy.org/"];
const UPSTREAM_TRIES = 3;
const UPSTREAM_WAIT_MS = 3000; // a healthy answer takes about one second
const SCRIPTS = { "/install.sh": [INSTALL_SH, "text/x-shellscript"], "/install.ps1": [INSTALL_PS1, "text/plain"] };
const MANIFESTS = { "/manifest.json": MAC_REPO, "/manifest-win.json": WIN_REPO };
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

// The time limit covers the response headers only, never the download itself.
async function open(url, init) {
  const limit = new AbortController();
  const timer = setTimeout(() => limit.abort(), UPSTREAM_WAIT_MS);
  try {
    return await fetch(url, { ...init, signal: limit.signal });
  } catch (error) {
    return { status: limit.signal.aborted ? "timeout" : `error ${error?.message ?? ""}`.trim() };
  } finally {
    clearTimeout(timer);
  }
}

async function streamFile(request, env, platform, version) {
  const file = FILES[platform](version);
  const source = githubUrl(file, version);
  const headers = new Headers();
  for (const h of ["range", "if-range"]) if (request.headers.has(h)) headers.set(h, request.headers.get(h));

  const failures = [];
  let asset;
  let upstream;
  for (let n = 0; n < UPSTREAM_TRIES && !upstream; n++) {
    if (!asset) {
      // GitHub answers with a short-lived link to its file host.
      const release = await open(source, { redirect: "manual" });
      if (release.status === 404) return new Response("No such installer. See https://detars.xyz/download/\n", { status: 404 });
      asset = release.headers?.get("location");
      if (!asset) { failures.push(`github ${release.status}`); continue; }
    }
    // no-store: the installers exceed the CDN cache limit, and a cached fetch may drop the range.
    const res = await open(asset, { method: request.method, headers, cache: "no-store" });
    if (res.ok || res.status === 416) { upstream = res; break; }
    failures.push(`files ${res.status}`);
    if (typeof res.status === "number") asset = undefined; // refused: ask for a new link
  }

  const out = new Headers({ "cache-control": "no-store" });
  if (failures.length) {
    out.set("x-upstream-failures", failures.join(", "));
    record(env, request, `/file/${platform}`, upstream ? "retried" : "mirror-fallback", version, failures.join(", "));
  }
  if (!upstream) {
    out.set("location", (await liveMirror(source)) + source);
    return new Response(null, { status: 302, headers: out });
  }
  out.set("content-disposition", `attachment; filename="${file.name}"`);
  for (const h of ["content-type", "content-length", "content-range", "accept-ranges", "etag", "last-modified"]) {
    if (upstream.headers.has(h)) out.set(h, upstream.headers.get(h));
  }
  return new Response(upstream.body, { status: upstream.status, headers: out });
}

async function liveMirror(source) {
  for (const mirror of MIRRORS) {
    const res = await open(mirror + source, { headers: { range: "bytes=0-0" } });
    await res.body?.cancel();
    // A mirror's own landing or error page also answers 200, as HTML.
    if (res.ok && !res.headers.get("content-type")?.includes("text/html")) return mirror;
  }
  return MIRRORS[0]; // probed from Cloudflare, so the visitor may still get through
}

function record(env, request, path, route, version, detail = "") {
  try {
    env.DOWNLOADS?.writeDataPoint({
      blobs: [path, route, version ?? "", request.cf?.country ?? "", request.headers.get("user-agent")?.slice(0, 120) ?? "", detail],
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

    if (Object.hasOwn(SCRIPTS, path)) {
      const [body, type] = SCRIPTS[path];
      record(env, request, path, "script", null);
      return new Response(body, { headers: { "content-type": `${type}; charset=utf-8`, "cache-control": "public, max-age=300" } });
    }

    if (Object.hasOwn(MANIFESTS, path)) {
      try {
        const manifest = await loadManifest(MANIFESTS[path]);
        return Response.json(manifest, { headers: { "cache-control": "public, max-age=300" } });
      } catch {
        return redirect(manifestUrl(MANIFESTS[path]));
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
    if (file && VERSION_RE.test(file[2])) return streamFile(request, env, file[1], file[2]);

    if (path === "/") return redirect("https://detars.xyz/download/");
    return new Response("Not found. Download DeTars at https://detars.xyz/download/\n", { status: 404 });
  }
};
