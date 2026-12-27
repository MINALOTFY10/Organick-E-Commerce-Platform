/** Posts for the tests. The shop never shows them. */

import type Blog from "@/types/blog";
import type BlogSection from "@/types/blog-section";

let made = 0;
const section = (type: BlogSection["type"], rest: Partial<BlogSection>): BlogSection => ({ id: `s${made++}`, type, content: null, items: [], ...rest });
const both = (en: string, ar: string | null = null) => ({ en, ar });

export const BREAD: Blog = {
  id: "b1", slug: "keep-bread-fresh", heroImage: "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04", publishDate: "2026-12-26T22:30:00Z", author: "Organick",
  title: both("Fresh until Friday", "طازة لحد الجمعة"), subtitle: both("Where to keep a loaf.", "تحط الرغيف فين."),
  sections: [
    section("PARAGRAPH", { content: both("Buy it warm.", "اشتريه سخن.") }),
    section("HEADING", { content: both("Never the fridge", "أوعى التلاجة") }),
    section("PARAGRAPH", { content: both("Whole wheat bread and <b>Raw honey</b> belong together.", "عيش قمح كامل مع عسل نحل خام.") }),
    section("QUOTE", { content: both("Only in English.") }),
    section("ORDERED_LIST", { items: [both("Slice it", "قطعه"), both("Freeze it", "جمده")] }),
    section("LIST", { items: [both("A cloth"), both("A box")] }),
  ],
};

/** The same post, and as many older ones as a test needs. */
export const posts = (count: number): Blog[] =>
  Array.from({ length: count }, (_, at) => ({ ...BREAD, id: `b${at}`, slug: `post-${at}`, title: both(`Post ${at}`, `حكاية ${at}`) }));
