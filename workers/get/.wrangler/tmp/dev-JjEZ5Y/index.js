var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// src/index.js
import INSTALL_SH from "./ff84b092d6e0e4616e2e2e3afff63925bfc155bf-install.sh";
var REPO = "rrmars/detars-releases";
var GITHUB_DOWNLOAD = `https://github.com/${REPO}/releases/download`;
var MANIFEST_URL = `https://github.com/${REPO}/releases/latest/download/detars-update-stable.json`;
var MIRROR_PREFIX = "https://ghfast.top/";
var RELEASES_PAGE = `https://github.com/${REPO}/releases/latest`;
var VERSION_RE = /^\d+\.\d+\.\d+$/;
async function loadManifest() {
  const res = await fetch(MANIFEST_URL, { cf: { cacheTtl: 300, cacheEverything: true } });
  if (!res.ok) throw new Error(`manifest HTTP ${res.status}`);
  return res.json();
}
__name(loadManifest, "loadManifest");
function pickRoute(request, url) {
  const via = url.searchParams.get("via");
  if (via === "github" || via === "mirror") return via;
  return request.cf?.country === "CN" ? "mirror" : "github";
}
__name(pickRoute, "pickRoute");
function withRoute(target, route) {
  return route === "mirror" ? `${MIRROR_PREFIX}${target}` : target;
}
__name(withRoute, "withRoute");
function record(env, request, path, route, version) {
  try {
    env.DOWNLOADS?.writeDataPoint({
      blobs: [path, route, version ?? "", request.cf?.country ?? "", request.headers.get("user-agent")?.slice(0, 120) ?? ""],
      indexes: [path]
    });
  } catch {
  }
}
__name(record, "record");
function redirect(location) {
  return new Response(null, { status: 302, headers: { location, "cache-control": "no-store" } });
}
__name(redirect, "redirect");
var src_default = {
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

// ../../../momocenter/node_modules/.pnpm/wrangler@4.90.0/node_modules/wrangler/templates/middleware/middleware-ensure-req-body-drained.ts
var drainBody = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } finally {
    try {
      if (request.body !== null && !request.bodyUsed) {
        const reader = request.body.getReader();
        while (!(await reader.read()).done) {
        }
      }
    } catch (e) {
      console.error("Failed to drain the unused request body.", e);
    }
  }
}, "drainBody");
var middleware_ensure_req_body_drained_default = drainBody;

// ../../../momocenter/node_modules/.pnpm/wrangler@4.90.0/node_modules/wrangler/templates/middleware/middleware-miniflare3-json-error.ts
function reduceError(e) {
  return {
    name: e?.name,
    message: e?.message ?? String(e),
    stack: e?.stack,
    cause: e?.cause === void 0 ? void 0 : reduceError(e.cause)
  };
}
__name(reduceError, "reduceError");
var jsonError = /* @__PURE__ */ __name(async (request, env, _ctx, middlewareCtx) => {
  try {
    return await middlewareCtx.next(request, env);
  } catch (e) {
    const error = reduceError(e);
    return Response.json(error, {
      status: 500,
      headers: { "MF-Experimental-Error-Stack": "true" }
    });
  }
}, "jsonError");
var middleware_miniflare3_json_error_default = jsonError;

// .wrangler/tmp/bundle-LCxfSb/middleware-insertion-facade.js
var __INTERNAL_WRANGLER_MIDDLEWARE__ = [
  middleware_ensure_req_body_drained_default,
  middleware_miniflare3_json_error_default
];
var middleware_insertion_facade_default = src_default;

// ../../../momocenter/node_modules/.pnpm/wrangler@4.90.0/node_modules/wrangler/templates/middleware/common.ts
var __facade_middleware__ = [];
function __facade_register__(...args) {
  __facade_middleware__.push(...args.flat());
}
__name(__facade_register__, "__facade_register__");
function __facade_invokeChain__(request, env, ctx, dispatch, middlewareChain) {
  const [head, ...tail] = middlewareChain;
  const middlewareCtx = {
    dispatch,
    next(newRequest, newEnv) {
      return __facade_invokeChain__(newRequest, newEnv, ctx, dispatch, tail);
    }
  };
  return head(request, env, ctx, middlewareCtx);
}
__name(__facade_invokeChain__, "__facade_invokeChain__");
function __facade_invoke__(request, env, ctx, dispatch, finalMiddleware) {
  return __facade_invokeChain__(request, env, ctx, dispatch, [
    ...__facade_middleware__,
    finalMiddleware
  ]);
}
__name(__facade_invoke__, "__facade_invoke__");

// .wrangler/tmp/bundle-LCxfSb/middleware-loader.entry.ts
var __Facade_ScheduledController__ = class ___Facade_ScheduledController__ {
  constructor(scheduledTime, cron, noRetry) {
    this.scheduledTime = scheduledTime;
    this.cron = cron;
    this.#noRetry = noRetry;
  }
  static {
    __name(this, "__Facade_ScheduledController__");
  }
  #noRetry;
  noRetry() {
    if (!(this instanceof ___Facade_ScheduledController__)) {
      throw new TypeError("Illegal invocation");
    }
    this.#noRetry();
  }
};
function wrapExportedHandler(worker) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return worker;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  const fetchDispatcher = /* @__PURE__ */ __name(function(request, env, ctx) {
    if (worker.fetch === void 0) {
      throw new Error("Handler does not export a fetch() function.");
    }
    return worker.fetch(request, env, ctx);
  }, "fetchDispatcher");
  return {
    ...worker,
    fetch(request, env, ctx) {
      const dispatcher = /* @__PURE__ */ __name(function(type, init) {
        if (type === "scheduled" && worker.scheduled !== void 0) {
          const controller = new __Facade_ScheduledController__(
            Date.now(),
            init.cron ?? "",
            () => {
            }
          );
          return worker.scheduled(controller, env, ctx);
        }
      }, "dispatcher");
      return __facade_invoke__(request, env, ctx, dispatcher, fetchDispatcher);
    }
  };
}
__name(wrapExportedHandler, "wrapExportedHandler");
function wrapWorkerEntrypoint(klass) {
  if (__INTERNAL_WRANGLER_MIDDLEWARE__ === void 0 || __INTERNAL_WRANGLER_MIDDLEWARE__.length === 0) {
    return klass;
  }
  for (const middleware of __INTERNAL_WRANGLER_MIDDLEWARE__) {
    __facade_register__(middleware);
  }
  return class extends klass {
    #fetchDispatcher = /* @__PURE__ */ __name((request, env, ctx) => {
      this.env = env;
      this.ctx = ctx;
      if (super.fetch === void 0) {
        throw new Error("Entrypoint class does not define a fetch() function.");
      }
      return super.fetch(request);
    }, "#fetchDispatcher");
    #dispatcher = /* @__PURE__ */ __name((type, init) => {
      if (type === "scheduled" && super.scheduled !== void 0) {
        const controller = new __Facade_ScheduledController__(
          Date.now(),
          init.cron ?? "",
          () => {
          }
        );
        return super.scheduled(controller);
      }
    }, "#dispatcher");
    fetch(request) {
      return __facade_invoke__(
        request,
        this.env,
        this.ctx,
        this.#dispatcher,
        this.#fetchDispatcher
      );
    }
  };
}
__name(wrapWorkerEntrypoint, "wrapWorkerEntrypoint");
var WRAPPED_ENTRY;
if (typeof middleware_insertion_facade_default === "object") {
  WRAPPED_ENTRY = wrapExportedHandler(middleware_insertion_facade_default);
} else if (typeof middleware_insertion_facade_default === "function") {
  WRAPPED_ENTRY = wrapWorkerEntrypoint(middleware_insertion_facade_default);
}
var middleware_loader_entry_default = WRAPPED_ENTRY;
export {
  __INTERNAL_WRANGLER_MIDDLEWARE__,
  middleware_loader_entry_default as default
};
//# sourceMappingURL=index.js.map
