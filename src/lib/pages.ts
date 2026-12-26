import { legalEn } from "@/lib/legal.en";
import { legalZh } from "@/lib/legal.zh";
import { legalZhHant } from "@/lib/legal.zh-hant";
import { legalJa } from "@/lib/legal.ja";
import { legalFr } from "@/lib/legal.fr";
import { legalEs } from "@/lib/legal.es";
import { legalKo } from "@/lib/legal.ko";
import { legalPtBr } from "@/lib/legal.pt-br";
import { legalDe } from "@/lib/legal.de";
import { legalIt } from "@/lib/legal.it";
import { legalAr } from "@/lib/legal.ar";
import { legalHi } from "@/lib/legal.hi";
import { legalEs419 } from "@/lib/legal.es-419";
import { legalLocalesFor, legalRoutes, type LegalKey } from "@/lib/legal";
import { withLocale, type Locale } from "@/lib/site";
import { pagesEn } from "@/lib/pages.en";
import { pagesEs } from "@/lib/pages.es";
import { pagesFr } from "@/lib/pages.fr";
import { pagesJa } from "@/lib/pages.ja";
import { pagesZh } from "@/lib/pages.zh";
import { pagesZhHant } from "@/lib/pages.zh-hant";
import { pagesKo } from "@/lib/pages.ko";
import { pagesPtBr } from "@/lib/pages.pt-br";
import { pagesDe } from "@/lib/pages.de";
import { pagesIt } from "@/lib/pages.it";
import { pagesAr } from "@/lib/pages.ar";
import { pagesHi } from "@/lib/pages.hi";
import { pagesEs419 } from "@/lib/pages.es-419";

export type Block =
  | { type: "p"; html: string }
  | { type: "list"; items: string[] }
  | { type: "cards"; items: { title: string; body: string; tag?: string }[] }
  | { type: "tiles"; items: { title: string; sub: string; note?: string; href?: string }[] }
  | { type: "faq"; items: { q: string; a: string }[] }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "commands"; items: { label: string; code: string }[]; note?: string };

export type Section = { h2: string; id?: string; intro?: string; blocks: Block[] };

export type PageContent = {
  title: string;
  description: string;
  kicker: string;
  h1: string;
  answer: string;
  sections: Section[];
  cta?: { label: string; route: string };
  /** Long-form document (legal pages): quieter section headings. */
  doc?: boolean;
  /** e.g. "Last updated: …", shown under the title. */
  updated?: string;
  /** Short note shown under the title (translation status). HTML. */
  notice?: string;
  /** Language of the copy when it differs from the page locale. */
  lang?: string;
  /** Canonical locale when this copy duplicates another locale's page. */
  canonicalLocale?: Locale;
  /** Restricts hreflang alternates to the locales that have their own copy. */
  alternateLocales?: readonly Locale[];
};

export const pageRoutes = [
  "how-it-works",
  "reliable",
  "download",
  "faq",
  "about",
  "updates",
  "research"
] as const;

export type PageKey = (typeof pageRoutes)[number];

export { legalRoutes, type LegalKey };

/** Every route rendered by [page].astro and [locale]/[page].astro. */
export const allPageRoutes = [...pageRoutes, ...legalRoutes] as const;
export type AnyPageKey = PageKey | LegalKey;

const data: Record<Locale, Record<PageKey, PageContent>> = {
  en: pagesEn,
  zh: pagesZh,
  "zh-Hant": pagesZhHant,
  ja: pagesJa,
  fr: pagesFr,
  es: pagesEs,
  ko: pagesKo,
  "pt-BR": pagesPtBr,
  de: pagesDe,
  it: pagesIt,
  ar: pagesAr,
  hi: pagesHi,
  "es-419": pagesEs419
};

const isLegalKey = (key: AnyPageKey): key is LegalKey => (legalRoutes as readonly string[]).includes(key);

const legalPages: Record<Locale, typeof legalEn> = {
  en: legalEn,
  zh: legalZh,
  "zh-Hant": legalZhHant,
  ja: legalJa,
  fr: legalFr,
  es: legalEs,
  ko: legalKo,
  "pt-BR": legalPtBr,
  de: legalDe,
  it: legalIt,
  ar: legalAr,
  hi: legalHi,
  "es-419": legalEs419
};

function getLegalPage(locale: Locale, key: LegalKey): PageContent {
  const pages = legalPages[locale]((route) => withLocale(locale, route));
  return { ...pages[key], alternateLocales: legalLocalesFor(key) };
}

export function getPage(locale: Locale, key: AnyPageKey): PageContent {
  if (isLegalKey(key)) return getLegalPage(locale, key);
  return data[locale][key];
}

export function faqJsonLd(content: PageContent) {
  const faq = content.sections.flatMap((s) => s.blocks).find((b) => b.type === "faq");
  if (!faq || faq.type !== "faq") return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a.replace(/<[^>]+>/g, "") }
    }))
  };
}
