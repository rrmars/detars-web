import type { Href, LegalKey } from "@/lib/legal";
import { spanishLegal } from "@/lib/legal.es";
import type { PageContent } from "@/lib/pages";

export function legalEs419(href: Href): Record<LegalKey, PageContent> {
  return spanishLegal(href, "es-419");
}
