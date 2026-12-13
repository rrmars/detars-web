import { getCollection, type CollectionEntry } from "astro:content";
import { availability } from "@/lib/download";
import { locales, localeSegment, withLocale, type Locale } from "@/lib/site";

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

type Labels = {
  facts: string;
  download: string;
  pricing: string;
  faq: string;
  switchIndex: string;
  moreInGroup: string;
  allQuestions: string;
  moreStories: string;
  originalStory: string;
  alsoIn: string;
  storyKicker: string;
  guideKicker: string;
};

const en: Labels = {
  facts: "DeTars at a glance",
  download: "Download DeTars",
  pricing: "Pricing",
  faq: "FAQ",
  switchIndex: "Should I switch?",
  moreInGroup: "More questions like this",
  allQuestions: "All 17 questions",
  moreStories: "More stories",
  originalStory: "An original DeTars story.",
  alsoIn: "Also in",
  storyKicker: "DeTars Stories",
  guideKicker: "Should I switch?"
};

const zh: Labels = {
  facts: "关于 DeTars",
  download: "下载 DeTars",
  pricing: "价格",
  faq: "常见问题",
  switchIndex: "要不要换？",
  moreInGroup: "同类问题",
  allQuestions: "全部 17 个问题",
  moreStories: "更多故事",
  originalStory: "DeTars 原创故事。",
  alsoIn: "其他语言",
  storyKicker: "DeTars 故事",
  guideKicker: "要不要换？"
};

const storyOnly = (moreStories: string, originalStory: string, alsoIn: string, storyKicker: string): Labels => ({
  ...en,
  moreStories,
  originalStory,
  alsoIn,
  storyKicker
});

export const editorialLabels: Record<Locale, Labels> = {
  en,
  zh,
  "zh-Hant": storyOnly("更多故事", "DeTars 原創故事。", "其他語言", "DeTars 故事"),
  ja: storyOnly("ほかの物語", "DeTars オリジナルストーリー。", "ほかの言語", "DeTars Stories"),
  fr: storyOnly("D’autres histoires", "Une histoire originale DeTars.", "Aussi en", "Histoires DeTars"),
  es: storyOnly("Más historias", "Una historia original de DeTars.", "También en", "Historias de DeTars"),
  ko: storyOnly("다른 이야기", "DeTars 오리지널 이야기.", "다른 언어", "DeTars 이야기"),
  "pt-BR": storyOnly("Mais histórias", "Uma história original da DeTars.", "Também em", "Histórias da DeTars"),
  de: storyOnly("Weitere Geschichten", "Eine Originalgeschichte von DeTars.", "Auch auf", "DeTars-Geschichten")
};

/** Story pages outside en/zh link back to the index their readers can use: zh-Hant to Chinese, the rest to English. */
export const storiesIndexLocale = (locale: Locale): Locale => (locale === "zh" || locale === "zh-Hant" ? "zh" : "en");

// Platform facts follow the download page's availability, so the sentence AI systems quote
// never promises an installer the site does not offer yet.
const platformNames = {
  en: { macArm: "macOS on Apple silicon", macIntel: "macOS on Intel", win: "Windows 10/11 (x64)" },
  zh: { macArm: "Apple 芯片的 macOS", macIntel: "Intel 芯片的 macOS", win: "Windows 10/11 x64" }
} as const;

export function factsBody(locale: "en" | "zh"): string {
  const names = platformNames[locale];
  const ready = (Object.keys(names) as (keyof typeof names)[]).filter((k) => availability[k]).map((k) => names[k]);
  const soon = (Object.keys(names) as (keyof typeof names)[]).filter((k) => !availability[k]).map((k) => names[k]);
  if (locale === "zh") {
    return `DeTars 是一款桌面应用，目前提供 ${ready.join("、")} 版本${soon.length ? `，${soon.join("、")} 版本即将推出` : ""}。用你自己的 API 密钥（支持 20 多家模型服务商）免费使用；不想管理密钥，也可以购买 DeTars 积分使用官方模型。记忆存在你自己的电脑上；使用云端模型时，任务需要的内容会发送给对应的服务商。`;
  }
  const list = (xs: string[]) => (xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`);
  return `DeTars is a desktop app, available today for ${list(ready)}${soon.length ? `; ${list(soon)} ${soon.length > 1 ? "are" : "is"} coming soon` : ""}. It is free with your own API keys from 20+ model providers; optional DeTars credits cover official models if you would rather not manage keys. Memory stays on your own disk, and when you use a cloud model, the task inputs it needs are sent to that provider.`;
}
