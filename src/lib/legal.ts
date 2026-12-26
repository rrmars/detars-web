// Every full-site locale has its own pricing and policy pages. English governs.
import { locales } from "@/lib/site";

export const legalRoutes = ["pricing", "terms", "privacy", "refund"] as const;

export type LegalKey = (typeof legalRoutes)[number];

export const legalLocales = locales;
export const privacyLocales = locales;
export const legalLocalesFor = (_key: LegalKey) => legalLocales;

export const LEGAL_UPDATED = { en: "Last updated: November 30, 2026", zh: "最后更新:2026 年 11 月 30 日" } as const;
export const LEGAL_TERMS_UPDATED = { en: "Last updated: November 30, 2026", zh: "最后更新:2026 年 11 月 30 日" } as const;

export const SUPPORT_EMAIL = "support@detars.xyz";
export const PADDLE_BUYER_TERMS_URL = "https://www.paddle.com/legal/checkout-buyer-terms";

export const CREDITS_PER_USD = 100;

/** Credit packs sold through Paddle. Prices are in USD and include sales tax / VAT. */
export const creditPacks = [10, 25, 50, 100].map((usd) => ({ usd, credits: usd * CREDITS_PER_USD }));

export type Href = (route: string) => string;

export const mailto = `<a href="mailto:${SUPPORT_EMAIL}">${SUPPORT_EMAIL}</a>`;

/** Wraps an ALL-CAPS legal paragraph (disclaimers) so Page.astro can set it for readability. */
export const caps = (html: string) => `<span class="caps">${html}</span>`;
