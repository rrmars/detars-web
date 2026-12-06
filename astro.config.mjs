import { defineConfig, envField } from "astro/config";
import remarkCjkFriendly from "remark-cjk-friendly";
import { scenarioSitemap } from "./scripts/scenarios/sitemap.mjs";

export default defineConfig({
  site: process.env.SITE_URL || "https://detars.xyz",
  // /pay is the Paddle checkout landing page: never in the sitemap (it is also noindex).
  // The legal pages exist in en and zh; the other locales serve the English text
  // with canonical -> English (src/lib/legal.ts), so those copies stay out too.
  // Scenario indexes use the same canonical fallback until a locale has a translated guide.
  integrations: [
    scenarioSitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        if (/\/pay\/?$/.test(path)) return false;
        if (/^\/(zh-hant|ja|fr|es)\/(pricing|terms|privacy|refund)\/?$/.test(path)) return false;
        if (/^\/(ko|pt-br|de)\/(pricing|terms|refund)\/?$/.test(path)) return false;
        return true;
      }
    })
  ],
  // /proof was retired; old links land on the scenario library instead.
  // The investing pack was renamed Equity (/packs/investing -> /packs/equity).
  redirects: Object.fromEntries(
    ["", "zh", "zh-hant", "ja", "fr", "es", "ko", "pt-br", "de"].flatMap((seg) => {
      const p = seg ? `/${seg}` : "";
      return [
        [`${p}/proof`, `${p}/scenarios/`],
        [`${p}/packs/investing`, `${p}/packs/equity/`]
      ];
    })
  ),
  // CommonMark drops **bold** whose closing ** sits after CJK punctuation and before a CJK letter
  // (e.g. "…$1,788。**但…"); this plugin applies the CJK-friendly flanking rules.
  markdown: { remarkPlugins: [remarkCjkFriendly] },
  output: "static",
  trailingSlash: "ignore",
  vite: {
    define: {
      __BUILD_DATE__: JSON.stringify(new Date().toISOString())
    }
  },
  env: {
    schema: {
      SITE_URL: envField.string({
        context: "server",
        access: "public",
        optional: true
      })
    }
  }
});
