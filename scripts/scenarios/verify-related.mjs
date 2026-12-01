import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { scenarioPath } from "./content.mjs";

const attr = (tag) => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const pageRoute = (locale, slug) => `${scenarioPath(locale, slug).replace(/\/$/, "")}/`;
const lang = (locale) => locale === "zh" ? "zh-Hans" : locale;

export function verifyRelatedScenarios(root, published, domains, pilot) {
  const dir = join(root, "src/data/scenario-related");
  const tables = new Map();
  const short = [];
  for (const name of readdirSync(dir).filter((f) => f.endsWith(".json")).sort()) {
    for (const [slug, row] of Object.entries(JSON.parse(readFileSync(join(dir, name), "utf8")))) {
      assert.ok(published[slug]?.includes("en"), `unknown source ${slug}`);
      assert.equal(name, `${domains.get(slug)}.json`, `${slug}: misplaced editorial entry`);
      assert.ok(!tables.has(slug), `${slug}: duplicate editorial entry`);
      assert.ok(row.cluster?.trim(), `${slug}: missing cluster rationale`);
      assert.ok(Array.isArray(row.links) && row.links.length <= 5, `${slug}: invalid link list`);
      if (row.links.length < 3) {
        assert.ok(row.gap?.trim(), `${slug}: explain why there are fewer than three useful peers instead of padding`);
        short.push({ slug, links: row.links.length, gap: row.gap });
      }
      const seen = new Set();
      for (const edge of row.links) {
        assert.equal(edge.length, 3, `${slug}: edge needs target, reason and relationship`);
        const [target, reason, kind] = edge;
        assert.ok(target !== slug && published[target]?.includes("en"), `${slug}: self link or missing ${target}`);
        assert.ok(!seen.has(target), `${slug}: duplicate ${target}`);
        assert.ok(typeof reason === "string" && reason.trim().length > 10, `${slug}: missing explanation for ${target}`);
        assert.ok(kind === "direct" || kind === "adjacent", `${slug}: invalid relation for ${target}`);
        seen.add(target);
      }
      if (pilot.has(slug)) assert.ok([...pilot].filter((peer) => peer !== slug).every((peer) => seen.has(peer)), `${slug}: retain both Wave 1 links`);
      tables.set(slug, row);
    }
  }
  assert.deepEqual([...tables.keys()].sort(), Object.keys(published).sort(), "one editorial entry for every published scenario");
  const read = (route) => readFileSync(join(root, "dist", route, "index.html"), "utf8");
  const targetTitles = new Map();
  const buckets = {};
  let relatedCount = 0, fallbackCount = 0;
  const exportRows = [];
  for (const [slug, locales] of Object.entries(published)) {
    const { links, cluster } = tables.get(slug);
    for (const locale of locales) {
      const route = pageRoute(locale, slug);
      const html = read(route);
      const navMatch = html.match(/<nav\b[^>]*\sdata-scenario-related\b[^>]*>([\s\S]*?)<\/nav>/);
      const reportStart = html.indexOf('<div class="prose report-body"');
      const cta = html.indexOf('<aside class="scenario-next"');
      const all = [...html.matchAll(/<a\b[^>]*\sdata-related-scenario\b[^>]*>/g)];
      assert.equal(all.length, links.length, `${route}: generated link count`);
      assert.equal(Boolean(navMatch), links.length > 0, `${route}: related nav present exactly when needed`);
      if (navMatch) assert.ok(navMatch.index > reportStart && navMatch.index < cta, `${route}: related nav belongs in the report, not header or footer`);
      const items = [...(navMatch?.[1] ?? "").matchAll(/<li\b[^>]*>\s*(<a\b[^>]*>)([^<]+)<\/a>([\s\S]*?)<\/li>/g)];
      assert.equal(items.length, links.length, `${route}: native, nonempty link labels in separate list items`);
      const edges = [];
      for (const [i, [target, why, kind]] of links.entries()) {
        const targetLocale = published[target].includes(locale) ? locale : "en";
        const href = pageRoute(targetLocale, target);
        if (!targetTitles.has(href)) targetTitles.set(href, read(href).match(/<h1\b[^>]*>([^<]+)<\/h1>/)?.[1]);
        const [, tag, title, badge] = items[i];
        assert.notEqual(route, href, `${route}: self link`);
        assert.equal(attr(tag).href, href, `${route}: target, rank and locale for ${target}`);
        assert.equal(attr(tag).hreflang, lang(targetLocale), `${route}: hreflang for ${target}`);
        assert.equal(attr(tag).lang, lang(targetLocale), `${route}: link text language for ${target}`);
        assert.equal(title.trim(), targetTitles.get(href)?.trim(), `${route}: label is the target page title for ${target}`);
        const fallback = targetLocale !== locale;
        assert.equal(/data-related-fallback/.test(badge), fallback, `${route}: visible English fallback for ${target}`);
        fallbackCount += Number(fallback);
        edges.push({ href, title: title.trim(), why, kind, fallback });
      }
      relatedCount += items.length;
      buckets[items.length] = (buckets[items.length] ?? 0) + 1;
      exportRows.push({ slug, route, locale, cluster, edges });
    }
  }
  return { relatedCount, buckets, fallbackCount, short, exportRows };
}
