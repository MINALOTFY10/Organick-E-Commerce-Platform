import { cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { inWidth } from "./photo-address";
import { PostPhoto } from "./post-photo";

afterEach(cleanup);
/** The folded paper, see ink.tsx. */
const PAPER = expect.stringContaining("photo-1603484477859");
const photo = (src: string) => render(<PostPhoto src={src} sizes="100vw" />).container.querySelector("img");

describe("the photo of a post", () => {
  it("comes in the width that the screen needs, and keeps the part that the admin chose", () => {
    expect(inWidth("https://images.unsplash.com/photo-1?rect=1,2,3,4&w=400&h=300&q=20", 1200)).toBe("https://images.unsplash.com/photo-1?rect=1%2C2%2C3%2C4&w=1200&q=75&auto=format");
    expect(inWidth("https://res.cloudinary.com/shop/image/upload/v1/a.png", 1200)).toContain("/upload/w_1200,");
  });

  it("stays as it is when it comes from a place we do not know", () => {
    expect(photo("https://example.test/photo.jpg?w=1")).toHaveAttribute("src", "https://example.test/photo.jpg?w=1");
  });

  it.each(["", "photo.jpg", "javascript:alert(1)", "data:text/html,x"])("is paper when its address is %j", (src) => {
    expect(photo(src)).toHaveAttribute("src", PAPER);
  });

  it("is paper when it cannot be loaded", () => {
    const { container } = render(<PostPhoto src="https://example.test/gone.jpg" sizes="100vw" />);
    fireEvent.error(container.querySelector("img")!);
    expect(container.querySelector("img")).toHaveAttribute("src", PAPER);
  });
});
