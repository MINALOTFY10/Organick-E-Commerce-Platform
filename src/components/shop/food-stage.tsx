import { useState } from "react";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { FoodPicture, type Frame } from "./food-picture";
import s from "./food-stage.module.css";

/** Which food is in front of the others. The one before it stays under it until its photo is there, and pointing at a food makes its photo ready. */
export function useFront(products: ShelfProduct[]) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [pointedAt, setPointedAt] = useState<string[]>([]);
  const front = products.find(({ slug }) => slug === chosen.at(-1)) ?? products[0];
  return {
    front,
    before: chosen.at(-2) ?? products[0].slug,
    pointedAt,
    choose: (slug: string) => { if (slug !== front.slug) setChosen((all) => [...all, slug]); },
    point: (slug: string) => setPointedAt((all) => (all.includes(slug) ? all : [...all, slug])),
  };
}

interface FoodStageProps extends Pick<ReturnType<typeof useFront>, "front" | "before" | "pointedAt"> { products: ShelfProduct[]; frame: Frame; eager?: boolean }

/** The photos, one over the other. They fill the place that the page gives them. */
export const FoodStage = ({ products, front, before, pointedAt, frame, eager }: FoodStageProps) => products
  .filter((product) => product === front || product.slug === before || pointedAt.includes(product.slug))
  .map((product) => (
    <div key={product.slug} className={s.food} data-place={product === front ? "front" : product.slug === before ? "before" : undefined}><FoodPicture product={product} frame={frame} eager={eager} /></div>
  ));
