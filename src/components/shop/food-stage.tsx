import { useState } from "react";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { FoodPicture, type Frame } from "./food-picture";
import s from "./food-stage.module.css";

/** Without the food, and with it on top. */
const onTop = (slugs: string[], slug: string) => [...slugs.filter((other) => other !== slug), slug];

/** Which food is in front of the others. Pointing at a food makes its photo ready. */
export function useFront(products: ShelfProduct[]) {
  const [chosen, setChosen] = useState<string[]>([]);
  const [pointedAt, setPointedAt] = useState<string[]>([]);
  const front = products.find(({ slug }) => slug === chosen.at(-1)) ?? products[0];
  return {
    front,
    /** Every food that was in front, the last one on top. A photo that is not there yet shows the ones under it. */
    pile: onTop(chosen.includes(products[0].slug) ? chosen : [products[0].slug, ...chosen], front.slug),
    pointedAt,
    choose: (slug: string) => { if (slug !== front.slug) setChosen((all) => onTop(all, slug)); },
    point: (slug: string) => setPointedAt((all) => (all.includes(slug) ? all : [...all, slug])),
  };
}

interface FoodStageProps extends Pick<ReturnType<typeof useFront>, "front" | "pile" | "pointedAt"> { products: ShelfProduct[]; frame: Frame; eager?: boolean }

/** The photos, one over the other. They fill the place that the page gives them. */
export const FoodStage = ({ products, front, pile, pointedAt, frame, eager }: FoodStageProps) => products
  .filter(({ slug }) => pile.includes(slug) || pointedAt.includes(slug))
  .map((product) => {
    const place = pile.indexOf(product.slug);
    return (
      <div key={product.slug} className={s.food} data-food={product.slug} data-front={product === front || undefined} style={{ zIndex: place < 0 ? undefined : place + 1 }} hidden={place < 0}>
        <FoodPicture product={product} frame={frame} eager={eager} />
      </div>
    );
  });
