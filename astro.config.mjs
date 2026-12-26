import { defineConfig, envField } from "astro/config";
import remarkCjkFriendly from "remark-cjk-friendly";
import { scenarioSitemap } from "./scripts/scenarios/sitemap.mjs";

export default defineConfig({
  site: process.env.SITE_URL || "https://detars.xyz",
  // /pay is the Paddle checkout landing page: never in the sitemap (it is also noindex).
  // Scenario indexes use the same canonical fallback until a locale has a translated guide.
  integrations: [
    scenarioSitemap({
      filter: (page) => !/\/pay\/?$/.test(new URL(page).pathname)
    })
  ],
  // /proof was retired; old links land on the scenario library instead.
  // The investing pack was renamed Equity (/packs/investing -> /packs/equity).
  redirects: Object.fromEntries(
    ["", "zh", "zh-hant", "ja", "fr", "es", "ko", "pt-br", "de", "it", "ar", "hi", "es-419"].flatMap((seg) => {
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
