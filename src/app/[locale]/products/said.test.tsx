import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { setFavourite } from "@/actions/favourite-actions";
import { deleteProductReview, submitProductReview } from "@/actions/review-actions";
import type { Lang } from "@/lib/shop/lang";
import type { Mine } from "@/lib/shop/mine";
import { NOTHING_SAID, type Said } from "@/lib/shop/said";
import { BUILT_IN_SHELF } from "@/lib/shop/shelf";
import { inShop } from "@/test/in-shop";
import { ProductPage } from "./_page/product-page";

vi.mock("@/actions/favourite-actions", () => ({ setFavourite: vi.fn() }));
vi.mock("@/actions/review-actions", () => ({ submitProductReview: vi.fn(), deleteProductReview: vi.fn() }));

const OK = { success: true, message: "" };
const mangoes = { ...BUILT_IN_SHELF.products.find(({ slug }) => slug === "mangoes")!, id: "p1" };
const SAID: Said = { average: 4.5, count: 2, reviews: [{ id: "r1", name: "Mona A.", rating: 5, comment: "Sweet as summer.", at: "2026-12-01T10:00:00Z" }] };
const GUEST: Mine = { signedIn: false, liked: false, review: null }, MONA: Mine = { ...GUEST, signedIn: true };

const answer = (mine: Mine) => vi.stubGlobal("fetch", vi.fn(async () => Response.json(mine)));
const show = (said = NOTHING_SAID, lang: Lang = "en", product: typeof mangoes | (Omit<typeof mangoes, "id"> & { id?: string }) = mangoes) =>
  render(inShop(lang, <ProductPage product={product} shelf={BUILT_IN_SHELF} said={said} />));

beforeEach(() => {
  answer(MONA);
  for (const action of [setFavourite, submitProductReview, deleteProductReview]) vi.mocked(action).mockReset().mockResolvedValue(OK);
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe("what people say", () => {
  it("shows the average, and what everybody wrote", () => {
    show(SAID);
    expect(screen.getByRole("region", { name: "What people say" }).textContent).toMatch(/4\.5.*2 people/);
    expect(screen.getByText("Sweet as summer.").closest("li")!.textContent).toMatch(/Mona A\..*1 December/);
  });

  it("speaks Arabic, with Arabic digits", () => {
    show(SAID, "ar");
    expect(screen.getByRole("region", { name: "الناس قالت إيه" }).textContent).toMatch(/٤[.٫]٥/);
  });

  it("is not there for food that the shop does not know yet", () => {
    show(NOTHING_SAID, "en", { ...mangoes, id: undefined });
    expect(screen.queryByRole("region", { name: "What people say" })).toBeNull();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("asks a guest to sign in, and comes back to this place", async () => {
    answer(GUEST);
    show();
    const link = await screen.findByRole("link", { name: "Say how it was" });
    expect(link).toHaveAttribute("href", `/en/login?callbackUrl=${encodeURIComponent("/en/products/mangoes#say")}`);
  });

  it("sends the words of a customer, and says that we read them first", async () => {
    show();
    fireEvent.click(await screen.findByRole("button", { name: "Say how it was" }));
    fireEvent.click(screen.getByRole("radio", { name: "Good" }));
    fireEvent.change(screen.getByRole("textbox"), { target: { value: " Very ripe " } });
    fireEvent.click(screen.getByRole("button", { name: "Send it" }));
    await waitFor(() => expect(submitProductReview).toHaveBeenCalledWith({ productId: "p1", rating: 4, comment: "Very ripe" }));
    expect(await screen.findByText("Very ripe")).toBeInTheDocument();
    expect(screen.getByRole("status").textContent).toContain("We read it first");
  });

  it("does not send an empty answer", async () => {
    show();
    fireEvent.click(await screen.findByRole("button", { name: "Say how it was" }));
    fireEvent.click(screen.getByRole("button", { name: "Send it" }));
    expect(submitProductReview).not.toHaveBeenCalled();
    expect(screen.getByText("Choose how it was")).toBeInTheDocument();
    expect(screen.getByText("Write a few words")).toBeInTheDocument();
  });

  it("lets a customer change or take out their own words", async () => {
    answer({ ...MONA, review: { rating: 2, comment: "Too green", status: "Approved" } });
    show();
    fireEvent.click(await screen.findByRole("button", { name: "Change it" }));
    expect(screen.getByRole("radio", { name: "Not so good" })).toBeChecked();
    expect(screen.getByRole("textbox")).toHaveValue("Too green");
    fireEvent.click(screen.getByRole("button", { name: "Leave it" }));
    fireEvent.click(screen.getByRole("button", { name: "Take it out" }));
    await waitFor(() => expect(deleteProductReview).toHaveBeenCalledWith("p1"));
    expect(await screen.findByRole("button", { name: "Say how it was" })).toBeInTheDocument();
  });
});

describe("food that you like", () => {
  it("is kept with one press, and let go with another", async () => {
    show();
    const like = await screen.findByRole("button", { name: "I like it" });
    expect(like).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(like);
    await waitFor(() => expect(like).toHaveAttribute("aria-pressed", "true"));
    expect(setFavourite).toHaveBeenLastCalledWith("p1", true);
    fireEvent.click(like);
    await waitFor(() => expect(setFavourite).toHaveBeenLastCalledWith("p1", false));
  });

  it("stays as it was when the shop says no", async () => {
    vi.mocked(setFavourite).mockResolvedValue({ success: false, message: "", status: 500 });
    show();
    const like = await screen.findByRole("button", { name: "I like it" });
    fireEvent.click(like);
    expect(await screen.findByRole("alert")).toBeInTheDocument();
    expect(like).toHaveAttribute("aria-pressed", "false");
  });

  it("sends a guest to the sign-in page", async () => {
    answer(GUEST);
    show();
    expect(await screen.findByRole("link", { name: "I like it" })).toHaveAttribute("href", `/en/login?callbackUrl=${encodeURIComponent("/en/products/mangoes")}`);
  });
});
