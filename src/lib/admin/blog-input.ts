/** Turns the sections of a post into what the blog editor changes, and back into what the API expects. */

import type { components } from "@/lib/api/schema";

type Schemas = components["schemas"];

export type SectionType = Schemas["SectionType"];

/** One line of a list. An empty text means that there is none. */
export interface ItemForm {
  en: string;
  ar: string;
}

export interface SectionForm {
  type: SectionType;
  content: string;
  contentAr: string;
  items: ItemForm[];
}

export interface BlogForm {
  title: string;
  titleAr: string;
  subtitle: string;
  subtitleAr: string;
  author: string;
  heroImageUrl: string;
  sections: SectionForm[];
}

export const isList = (type: SectionType) => type === "List" || type === "OrderedList";

export const sectionForms = (sections: Schemas["BlogSectionDto"][]): SectionForm[] =>
  sections.map(({ type, content, contentAr, items, itemsAr }) => ({
    type,
    content: content ?? "",
    contentAr: contentAr ?? "",
    items: items.map((en, index) => ({ en, ar: itemsAr[index] ?? "" })),
  }));

/**
 * The API refuses a list with text, a text section with items, and empty items.
 * The Arabic is always sent, also when it is empty: without it the API would keep the old one.
 */
export function toSections(sections: SectionForm[]) {
  return sections.map(({ type, content, contentAr, items }) => {
    if (!isList(type)) return { type, content: content.trim(), contentAr: contentAr.trim(), items: [], itemsAr: [] };
    const lines = items.map(({ en, ar }) => ({ en: en.trim(), ar: ar.trim() })).filter(({ en, ar }) => en || ar);
    // One Arabic item for every English one, or none at all
    const itemsAr = lines.some(({ ar }) => ar) ? lines.map(({ ar }) => ar) : [];
    return { type, content: null, contentAr: "", items: lines.map(({ en }) => en), itemsAr };
  });
}
