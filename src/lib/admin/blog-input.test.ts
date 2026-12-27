import { describe, expect, it } from "vitest";
import { sectionForms, toSections, type SectionForm } from "./blog-input";

const text = (rest: Partial<SectionForm>): SectionForm => ({ type: "Paragraph", content: "", contentAr: "", items: [], ...rest });

describe("toSections", () => {
  it("sends text sections without list items", () => {
    expect(toSections([text({ content: " Hello ", contentAr: " أهلا ", items: [{ en: "left over", ar: "" }] })])).toEqual([
      { type: "Paragraph", content: "Hello", contentAr: "أهلا", items: [], itemsAr: [] },
    ]);
  });

  it("sends lists without text and drops empty items", () => {
    expect(toSections([text({ type: "List", content: "left over", items: [{ en: " one ", ar: " واحد " }, { en: "", ar: "" }, { en: "two", ar: "اتنين" }] })])).toEqual([
      { type: "List", content: null, contentAr: "", items: ["one", "two"], itemsAr: ["واحد", "اتنين"] },
    ]);
  });

  it("sends no Arabic items for a list without any", () => {
    expect(toSections([text({ type: "List", items: [{ en: "one", ar: " " }] })])[0].itemsAr).toEqual([]);
  });

  it("keeps a half translated list as it is, so that the API can refuse it", () => {
    expect(toSections([text({ type: "List", items: [{ en: "one", ar: "واحد" }, { en: "two", ar: "" }] })])[0].itemsAr).toEqual(["واحد", ""]);
  });
});

describe("sectionForms", () => {
  it("loses nothing on the way to the form and back", () => {
    const sections = [
      { type: "Heading" as const, content: "Bread", contentAr: "عيش", items: [], itemsAr: [] },
      { type: "OrderedList" as const, content: null, contentAr: "", items: ["one", "two"], itemsAr: ["واحد", "اتنين"] },
      { type: "Paragraph" as const, content: "Not translated", contentAr: "", items: [], itemsAr: [] },
    ];
    expect(toSections(sectionForms(sections))).toEqual(sections);
  });
});
