import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { inShop } from "@/test/in-shop";
import { StaffOnly } from "./_page/staff-only";

it.each([
  ["en", "Staff only", /^Back to.the shop$/, "Sign in with another account"],
  ["ar", "للعاملين بس", "ارجع للمحل", "ادخل بحساب تاني"],
] as const)("tells a customer that the door is for the staff, and shows the ways out (%s)", (lang, title, home, other) => {
  render(inShop(lang, <StaffOnly />));
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(title);
  expect(screen.getByRole("link", { name: home })).toHaveAttribute("href", `/${lang}`);
  // After signing in as staff they arrive at the door they knocked on
  expect(screen.getByRole("link", { name: other })).toHaveAttribute("href", `/${lang}/login?callbackUrl=%2Fadmin`);
});
