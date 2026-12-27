import type { components } from "@/lib/api/schema";
import type Blog from "@/types/blog";
import type BlogSection from "@/types/blog-section";
import type { Written } from "@/types/blog-section";

type Schemas = components["schemas"];

const SECTION_TYPES: Record<Schemas["SectionType"], BlogSection["type"]> = {
  Paragraph: "PARAGRAPH",
  Heading: "HEADING",
  List: "LIST",
  OrderedList: "ORDERED_LIST",
  Quote: "QUOTE",
};

const written = (en: string, ar: string | null | undefined): Written => ({ en, ar: ar || null });

export function toBlogSummary(dto: Schemas["BlogListItemDto"]): Blog {
  return {
    id: dto.id,
    slug: dto.slug,
    heroImage: dto.heroImageUrl,
    publishDate: dto.publishedAt,
    author: dto.author,
    title: written(dto.title, dto.titleAr),
    subtitle: written(dto.subtitle, dto.subtitleAr),
    sections: [],
  };
}

export function toBlog(dto: Schemas["BlogDto"]): Blog {
  return {
    ...toBlogSummary(dto),
    // The API returns sections already in display order, and an Arabic item for every English one or for none
    sections: dto.sections.map(({ type, content, contentAr, items, itemsAr }, index) => ({
      id: `${dto.id}-${index}`,
      type: SECTION_TYPES[type],
      content: content === null ? null : written(content, contentAr),
      items: items.map((item, at) => written(item, itemsAr?.[at])),
    })),
  };
}
