import { act } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import CartButton from "./cart-button";

vi.mock("@/actions/cart-actions", () => ({
  getFullCart: vi.fn(),
  updateCartItemQuantity: vi.fn(),
  removeCartItem: vi.fn(),
}));

describe("CartButton", () => {
  it("hydrates the server HTML without a mismatch", async () => {
    // The server has no `document`.
    vi.stubGlobal("document", undefined);
    const html = renderToString(<CartButton cartCount={0} />);
    vi.unstubAllGlobals();

    const container = document.createElement("div");
    container.innerHTML = html;
    document.body.appendChild(container);

    const onRecoverableError = vi.fn();
    const root = await act(async () =>
      hydrateRoot(container, <CartButton cartCount={0} />, { onRecoverableError }),
    );

    expect(onRecoverableError).not.toHaveBeenCalled();
    // The drawer is still added to <body> once the page is interactive.
    expect(document.body.textContent).toContain("Your Cart");

    act(() => root.unmount());
    container.remove();
  });
});
