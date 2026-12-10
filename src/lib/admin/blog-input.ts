/** Turns the blog editor's sections into what the API expects. */

import type { components } from "@/lib/api/schema";

export type SectionType = components["schemas"]["SectionType"];

export interface SectionForm {
  type: SectionType;
  content: string;
  items: string[];
}

export interface BlogForm {
  title: string;
  subtitle: string;
  author: string;
  heroImageUrl: string;
  sections: SectionForm[];
}

export const isList = (type: SectionType) => type === "List" || type === "OrderedList";

/** The API refuses a list with text, a text section with items, and empty items. */
export function toSections(sections: SectionForm[]) {
  return sections.map(({ type, content, items }) =>
    isList(type)
      ? { type, content: null, items: items.map((item) => item.trim()).filter(Boolean) }
      : { type, content: content.trim(), items: [] },
  );
}
