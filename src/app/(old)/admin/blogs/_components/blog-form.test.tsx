import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { updateBlog } from "@/actions/blog-actions";
import BlogForm from "./blog-form";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/actions/blog-actions", () => ({ createBlog: vi.fn(), updateBlog: vi.fn(async () => ({ success: true, message: "" })) }));
afterEach(cleanup);

const POST = {
  id: "b1", slug: "bread", title: "Bread", titleAr: "عيش", subtitle: "Warm", subtitleAr: "سخن", author: "Organick",
  heroImageUrl: "https://example.test/a.jpg", publishedAt: "2026-12-23T08:00:00Z",
  sections: [
    { type: "Paragraph" as const, content: "Eat it", contentAr: "كله", items: [], itemsAr: [] },
    { type: "List" as const, content: null, contentAr: null, items: ["one", "two"], itemsAr: ["واحد", "اتنين"] },
  ],
};

it("keeps the Arabic when an admin changes something else", async () => {
  render(<BlogForm blog={POST} />);
  fireEvent.change(screen.getByDisplayValue("Bread"), { target: { value: "Fresh bread" } });
  fireEvent.change(screen.getByLabelText("Item 2 in Arabic"), { target: { value: "تاني" } });
  fireEvent.click(screen.getByRole("button", { name: /Update Post/ }));
  await waitFor(() => expect(updateBlog).toHaveBeenCalledWith("b1", {
    title: "Fresh bread", titleAr: "عيش", subtitle: "Warm", subtitleAr: "سخن", author: "Organick", heroImageUrl: POST.heroImageUrl,
    sections: [
      { type: "Paragraph", content: "Eat it", contentAr: "كله", items: [] },
      { type: "List", content: "", contentAr: "", items: [{ en: "one", ar: "واحد" }, { en: "two", ar: "تاني" }] },
    ],
  }));
});
