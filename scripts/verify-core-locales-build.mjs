// Run after npm run build. Test the rendered pages, not just the translation keys.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('dist');
const origin = 'https://detars.xyz';
const languages = { '': 'en', zh: 'zh-Hans', 'zh-hant': 'zh-Hant', ja: 'ja', fr: 'fr', es: 'es', ko: 'ko', 'pt-br': 'pt-BR', de: 'de', it: 'it', ar: 'ar', hi: 'hi-IN', 'es-419': 'es-419' };
const route = (segment, page) => '/' + [segment, page].filter(Boolean).join('/');
const normalize = url => url.replace(/\/$/, '') || '/';
const disk = url => path.join(root, decodeURI(url.split(/[?#]/)[0]));
const exists = url => fs.existsSync(path.join(disk(url), 'index.html')) || (fs.existsSync(disk(url)) && fs.statSync(disk(url)).isFile());
const read = url => fs.readFileSync(path.join(disk(url), 'index.html'), 'utf8');
const links = html => [...html.matchAll(/<a\b[^>]*href="(\/(?!\/)[^"]*)"/g)].map(m => m[1]);
const sitemap = fs.readdirSync(root).filter(f => /^sitemap.*\.xml$/.test(f)).map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n');
const indexed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => normalize(new URL(m[1]).pathname)));
const pages = ['', 'how-it-works', 'reliable', 'download', 'faq', 'about', 'updates', 'ai-team', 'auto-privacy', 'pricing', 'terms', 'privacy', 'refund', 'scenarios'];
for (const [section, min] of Object.entries({ packs: 10, switch: 28, stories: 11, research: 4 })) {
  const children = fs.readdirSync(path.join(root, section)).filter(name => name !== 'investing' && fs.existsSync(path.join(root, section, name, 'index.html')));
  assert.ok(children.length >= min, `Missing English ${section} routes`);
  pages.push(section, ...children.map(name => `${section}/${name}`));
}
const issues = new Set();
let checked = 0;
const llms = fs.readFileSync(path.join(root, 'llms.txt'), 'utf8');
for (const [segment, lang] of Object.entries(languages)) {
  for (const page of pages) {
    const url = route(segment, page);
    const check = (ok, why) => { if (!ok) issues.add(`${url}: ${why}`); };
    if (!exists(url)) { check(false, 'missing page'); continue; }
    const html = read(url);
    checked++;
    check(html.includes(`<html lang="${lang}"`), 'wrong content language');
    if (lang === 'ar') check(/<html [^>]*dir="rtl"/.test(html), 'missing RTL');
    check(!html.includes('undefined') && /<h1\b/.test(html), 'incomplete render');
    const picker = links(html.match(/<div class="lang-pop"[\s\S]*?<\/div>/)?.[0] || '').map(normalize);
    for (const href of new Set(links(html))) check(exists(href), `broken link ${href}`);
    if (page === 'scenarios') continue; // The dedicated scenario verifier checks fallback shells.
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    check(canonical === origin + (url === '/' ? '/' : `${url}/`), `canonical ${canonical}`);
    check(indexed.has(url), 'not in sitemap');
    if (!page) check(html.includes('id="future"'), 'missing future section');
    if (page === 'privacy') check(/OpenRouter/.test(html) && /Paddle/.test(html), 'missing privacy disclosures');
    if (page.startsWith('research/')) check(llms.includes(`](${canonical})`), 'report missing in llms.txt');
    const alternates = new Map([...html.matchAll(/<link rel="alternate"[^>]*>/g)].map(([tag]) => [tag.match(/hreflang="([^"]+)"/)?.[1], tag.match(/href="([^"]+)"/)?.[1]]));
    for (const [prefix, language] of Object.entries(languages)) {
      const target = route(prefix, page);
      check(picker.includes(target), `missing switch to ${target}`);
      const codes = prefix === 'es-419' ? 'MX AR BO CL CO CR CU DO EC GT HN NI PA PE PR PY SV UY VE'.split(' ').map(c => `es-${c}`) : [language];
      for (const code of codes) check(normalize(alternates.get(code) || 'missing') === normalize(origin + target), `alternate ${code}`);
      check(!alternates.has('es-419'), 'numeric hreflang');
      if (page === 'research' && prefix === segment) for (const article of pages.filter(p => p.startsWith('research/'))) check(links(html).map(normalize).includes(route(prefix, article)), `missing report ${article}`);
    }
  }
}
console.log({ checked, pagesPerLocale: pages.length, locales: Object.keys(languages).length, errors: issues.size });
if (issues.size) { console.error([...issues].slice(0, 80).join('\n')); process.exitCode = 1; }
