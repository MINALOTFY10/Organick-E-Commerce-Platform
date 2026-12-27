import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { BUILT_IN_SHELF } from "@/lib/shop/shelf";
import { inShop } from "@/test/in-shop";
import { FoodStage, useFront } from "./food-stage";

const FOODS = ["oranges", "garlic", "mangoes", "bananas"].map((slug) => BUILT_IN_SHELF.products.find((product) => product.slug === slug)!);

function Stage() {
  const { choose, point, ...stage } = useFront(FOODS);
  return <><FoodStage {...stage} products={FOODS} frame={{ phone: [1, 1], wide: [1, 1] }} />{FOODS.map(({ slug }) => <button key={slug} onClick={() => choose(slug)} onPointerEnter={() => point(slug)}>{slug}</button>)}</>;
}
/** The foods that can be seen, the front one first. */
const pile = () => [...document.querySelectorAll<HTMLElement>("[data-food]")].filter((food) => food.style.zIndex).sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex)).map((food) => food.dataset.food);
const press = (slug: string) => fireEvent.click(screen.getByRole("button", { name: slug }));

afterEach(cleanup);

it("keeps every food that was seen under the new one, because the new photo may not be there yet", () => {
  render(inShop("en", <Stage />));
  expect(pile()).toEqual(["oranges"]);
  press("garlic");
  press("mangoes");
  expect(pile()).toEqual(["mangoes", "garlic", "oranges"]);
  press("garlic");
  expect(pile()).toEqual(["garlic", "mangoes", "oranges"]);
});

it("makes a photo ready when you point at its food, and does not show it", () => {
  render(inShop("en", <Stage />));
  fireEvent.pointerEnter(screen.getByRole("button", { name: "bananas" }));
  expect(document.querySelector('[data-food="bananas"]')).toBeTruthy();
  expect(pile()).toEqual(["oranges"]);
});
