import type { Scenario } from "@/lib/scenarios";
import type { AnyLocale } from "@/lib/site";

type Cluster = { cluster: string; links: string[][] };
const files = import.meta.glob<Record<string, Cluster>>("../data/scenario-related/*.json", { eager: true, import: "default" });
const recommendations = new Map(Object.values(files).flatMap((table) => Object.entries(table)));

/** Rank by editorial order, not translation coverage. Resolve published translations once per route family. */
export function scenarioRecommendations(entries: Scenario[]) {
  const byKey = new Map<string, Map<AnyLocale, Scenario>>();
  for (const entry of entries) {
    const { translationKey, locale } = entry.data;
    const translations = byKey.get(translationKey) ?? new Map<AnyLocale, Scenario>();
    translations.set(locale, entry);
    byKey.set(translationKey, translations);
  }
  return (entry: Scenario): Scenario[] => {
    const { translationKey, locale } = entry.data;
    return recommendations.get(translationKey)?.links.flatMap(([targetKey]) => {
      const translations = byKey.get(targetKey);
      const target = translations?.get(locale) ?? translations?.get("en");
      return target ? [target] : [];
    }) ?? [];
  };
}
