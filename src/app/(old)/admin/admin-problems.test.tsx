import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import AdminError from "./error";
import AdminNotFound from "./not-found";

it("lets the admin try a broken page again, and logs the error but does not show it", () => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {}), retry = vi.fn(), error = new Error("connect ECONNREFUSED 10.0.0.7:5432");
  render(<AdminError error={error} retry={retry} />);
  expect(log).toHaveBeenCalledWith(error);
  expect(document.body.textContent).not.toContain("ECONNREFUSED");
  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(retry).toHaveBeenCalledOnce();
});

it("leads back to the dashboard from something that is not there", () => {
  render(<AdminNotFound />);
  expect(screen.getByRole("heading")).toHaveTextContent("Not found");
  expect(screen.getByRole("link", { name: "Back to the dashboard" })).toHaveAttribute("href", "/admin");
});
