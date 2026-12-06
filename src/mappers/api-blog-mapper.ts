import type { components } from "@/lib/api/schema";
import type Blog from "@/types/blog";
import type BlogSection from "@/types/blog-section";

type Schemas = components["schemas"];

const SECTION_TYPES: Record<Schemas["SectionType"], BlogSection["type"]> = {
  Paragraph: "PARAGRAPH",
  Heading: "HEADING",
  List: "LIST",
  OrderedList: "ORDERED_LIST",
  Quote: "QUOTE",
};

export function toBlogSummary(dto: Schemas["BlogListItemDto"]): Blog {
  const date = new Date(dto.publishedAt ?? 0);

  return {
    id: dto.id,
    slug: dto.slug,
    heroImage: dto.heroImageUrl,
    publishDate: date.toISOString().split("T")[0],
    month: date.toLocaleString("en-US", { month: "short", timeZone: "UTC" }),
    day: date.toLocaleString("en-US", { day: "2-digit", timeZone: "UTC" }),
    author: dto.author,
    title: dto.title,
    subtitle: dto.subtitle,
    sections: [],
  };
}

export function toBlog(dto: Schemas["BlogDto"]): Blog {
  return {
    ...toBlogSummary(dto),
    // The API returns sections already in display order.
    sections: dto.sections.map((section, index) => ({
      id: `${dto.id}-${index}`,
      type: SECTION_TYPES[section.type],
      content: section.content,
      items: section.items,
      order: index,
    })),
  };
}
