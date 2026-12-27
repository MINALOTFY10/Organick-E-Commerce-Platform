import type BlogSection from "@/types/blog-section";

export interface Part { heading?: BlogSection; blocks: BlogSection[] }

/** A post in parts: each heading with the text under it. The first part is what stands before the first heading, so it can be empty. */
export const partsOf = (sections: BlogSection[]): Part[] =>
  sections.reduce<Part[]>((parts, section) => {
    if (section.type === "HEADING") return [...parts, { heading: section, blocks: [] }];
    const last = parts[parts.length - 1];
    return [...parts.slice(0, -1), { ...last, blocks: [...last.blocks, section] }];
  }, [{ blocks: [] }]);
