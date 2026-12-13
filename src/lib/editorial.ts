import { getCollection, type CollectionEntry } from "astro:content";
import { availability } from "@/lib/download";
import { factsCopy } from "@/lib/editorial-copy";
import { locales, localeSegment, withLocale, type Locale } from "@/lib/site";

export { editorialLabels } from "@/lib/editorial-copy";

export type EditorialEntry = CollectionEntry<"editorial">;
export type EditorialSection = EditorialEntry["data"]["section"];

/** Route of a section page; slug "index" is the section landing page. */
export const editorialRoute = (section: EditorialSection, slug = "index"): string =>
  slug === "index" ? `/${section}` : `/${section}/${slug}`;

export const editorialHref = (locale: Locale, section: EditorialSection, slug = "index"): string =>
  `${withLocale(locale, editorialRoute(section, slug))}/`;

let cache: Promise<EditorialEntry[]> | undefined;
const all = () => (cache ??= getCollection("editorial"));

export async function getEditorial(section: EditorialSection, locale?: Locale): Promise<EditorialEntry[]> {
  return (await all())
    .filter((e) => e.data.section === section && (!locale || e.data.locale === locale))
    .sort((a, b) => a.data.order - b.data.order);
}

/** Locales in which the same page exists (same section + slug), in site locale order. */
export async function editorialLocales(section: EditorialSection, slug: string): Promise<Locale[]> {
  const found = new Set((await getEditorial(section)).filter((e) => e.data.slug === slug).map((e) => e.data.locale));
  return locales.filter((l) => found.has(l));
}

/** getStaticPaths helper: one path per non-English entry of a section (slug "index" or detail pages). */
export async function localizedPaths(section: EditorialSection, index: boolean) {
  return (await getEditorial(section))
    .filter((e) => e.data.locale !== "en" && (e.data.slug === "index") === index)
    .map((entry) => ({
      params: index ? { locale: localeSegment[entry.data.locale] } : { locale: localeSegment[entry.data.locale], slug: entry.data.slug },
      props: { entry }
    }));
}

export async function englishPaths(section: EditorialSection) {
  return (await getEditorial(section, "en"))
    .filter((e) => e.data.slug !== "index")
    .map((entry) => ({ params: { slug: entry.data.slug }, props: { entry } }));
}

// Platform facts follow the download page's availability, so the sentence AI systems quote
// never promises an installer the site does not offer yet.
export function factsBody(locale: Locale): string {
  const copy = factsCopy[locale];
  const platforms = ["macArm", "macIntel", "win"] as const;
  const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(copy.listSep)}${copy.listLast}${xs[xs.length - 1]}`);
  const ready = platforms.filter((k) => availability[k]).map((k) => copy[k]);
  const soon = platforms.filter((k) => !availability[k]).map((k) => copy[k]);
  const soonText = soon.length ? (soon.length > 1 ? copy.soon : copy.soonOne).replace("{soon}", list(soon)) : "";
  return `${copy.lead.replace("{ready}", list(ready))}${soonText}${copy.rest}`;
}
