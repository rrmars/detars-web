import sitemap from "@astrojs/sitemap";
import { existsSync, readFileSync } from "node:fs";

const scenarioRoute = /^\/(?:[a-z]{2}(?:-[a-z0-9]+)?\/)?scenarios(?:\/[^/]+)?\/?$/;
const directoryUrl = (url) => url.endsWith("/") ? url : `${url}/`;
const attributes = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

// Rendered canonicals and alternates are the authority: never infer translations from
// locale prefixes or include a fallback shell just because it has a generated route.
export function scenarioSitemap({ filter }) {
  let dir;
  const metadata = new Map();
  const scenarioHead = (value) => {
    const url = new URL(directoryUrl(value));
    if (!scenarioRoute.test(url.pathname)) return undefined;
    if (!metadata.has(url.href)) {
      const html = readFileSync(new URL(`.${url.pathname}index.html`, dir), "utf8");
      const head = html.slice(0, html.indexOf("</head>"));
      const tags = [...head.matchAll(/<link\b[^>]*>/g)].map(([tag]) => attributes(tag));
      const canonical = tags.find(({ rel }) => rel === "canonical")?.href;
      if (!canonical) throw new Error(`Missing scenario canonical: ${url.href}`);
      const links = tags.filter(({ rel, hreflang }) => rel === "alternate" && hreflang)
        .map(({ href, hreflang }) => ({ url: href, lang: hreflang }));
      metadata.set(url.href, { canonical, links });
    }
    return metadata.get(url.href);
  };
  const plugin = sitemap({
    filter: (value) => {
      if (!filter(value)) return false;
      const page = scenarioHead(value);
      return !page || page.canonical === directoryUrl(value);
    },
    serialize: (item) => {
      const page = scenarioHead(item.url);
      return page ? { ...item, url: page.canonical, links: page.links } : item;
    }
  });
  const buildSitemap = plugin.hooks["astro:build:done"];
  plugin.hooks["astro:build:done"] = async (ctx) => {
    dir = ctx.dir;
    metadata.clear();
    try {
      await buildSitemap(ctx);
      // The integration logs serialization failures rather than rejecting on its own.
      if (!existsSync(new URL("sitemap-index.xml", dir))) throw new Error("Sitemap index was not emitted");
    } finally {
      metadata.clear();
    }
  };
  return plugin;
}
