// @vitest-environment node
import { describe, expect, it } from "vitest";
import { toBlog } from "./api-blog-mapper";

describe("toBlog", () => {
  const dto = {
    id: "b1",
    slug: "post",
    title: "Post",
    titleAr: "حكاية",
    subtitle: "Sub",
    subtitleAr: null,
    author: "Mina",
    heroImageUrl: "x",
    publishedAt: "2026-03-05T00:00:00+00:00",
    sections: [
      { type: "Heading" as const, content: "A", contentAr: "أ", items: [], itemsAr: [] },
      { type: "OrderedList" as const, content: null, contentAr: null, items: ["one", "two"], itemsAr: ["واحد", "اتنين"] },
      { type: "List" as const, content: null, contentAr: null, items: ["three"], itemsAr: [] },
    ],
  };

  it("keeps the order of the sections, and both languages", () => {
    const blog = toBlog(dto);

    expect(blog).toMatchObject({ slug: "post", publishDate: dto.publishedAt, title: { en: "Post", ar: "حكاية" }, subtitle: { en: "Sub", ar: null } });
    expect(blog.sections.map((s) => s.type)).toEqual(["HEADING", "ORDERED_LIST", "LIST"]);
    expect(blog.sections[0].content).toEqual({ en: "A", ar: "أ" });
    expect(blog.sections[1].items).toEqual([{ en: "one", ar: "واحد" }, { en: "two", ar: "اتنين" }]);
  });

  it("has no Arabic for a list that nobody translated", () => expect(toBlog(dto).sections[2].items).toEqual([{ en: "three", ar: null }]));
});
