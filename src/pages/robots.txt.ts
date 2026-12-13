import type { APIRoute } from "astro";

import { getSiteUrl } from "@/lib/site";

export const GET: APIRoute = ({ site }) => {
  const baseUrl = site ?? getSiteUrl();
  // Content Signals (https://contentsignals.org/): DeTars content may be used for search,
  // AI answers grounded in it, and AI training. Every crawler reads the * group; naming
  // individual bots would make them skip it.
  const robots = `# DeTars welcomes search engines and AI systems.
# search: building a search index and providing search results.
# ai-input: using this content to ground AI answers (retrieval, grounding, AI search).
# ai-train: training or fine-tuning AI models.
User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /

Sitemap: ${new URL("/sitemap-index.xml", baseUrl).toString()}
`;

  return new Response(robots, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8"
    }
  });
};
