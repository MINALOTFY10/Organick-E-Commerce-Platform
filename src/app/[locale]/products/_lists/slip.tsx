import { useEffect, useRef, useState } from "react";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { tornBeside, tornFoot } from "@/components/paper/torn";
import { Stepper } from "@/components/shop/stepper";
import { Link } from "@/i18n/navigation";
import { inGroups, type Shelf, type ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { FoodPicture } from "../_parts/food-picture";
import { Was } from "../_parts/tag";
import { useHref } from "../_parts/use-href";
import s from "./slip.module.css";

const EDGES = { "--foot-edge": `polygon(${tornFoot(37)})`, "--foot-ink": `polygon(${tornFoot(71)})`, "--side-edge": `polygon(${tornBeside(0.4, 23)})`, "--side-ink": `polygon(${tornBeside(0.4, 61, 0.7)})` } as React.CSSProperties;

/** The last line that is above the middle of the screen. The photo follows it. */
function useReading(first: string, list: React.RefObject<HTMLElement | null>, key: string) {
  const [reading, setReading] = useState(first);
  useEffect(() => {
    const above = new Set<Element>(), lines = [...list.current!.querySelectorAll<HTMLElement>("[data-slug]")];
    const watch = new IntersectionObserver((changes) => {
      for (const { target, isIntersecting } of changes) above[isIntersecting ? "add" : "delete"](target);
      setReading((lines.findLast((line) => above.has(line)) ?? lines[0]).dataset.slug!);
    }, { rootMargin: "100000px 0px -48% 0px" });
    lines.forEach((line) => watch.observe(line));
    return () => watch.disconnect();
  }, [list, key]);
  return [reading, setReading] as const;
}

/** One long order slip. The photo of the food that you read about stays next to it. */
export function Slip({ shelf, products }: { shelf: Shelf; products: ShelfProduct[] }) {
  const { t, price } = useLang();
  const hrefOf = useHref();
  const list = useRef<HTMLDivElement>(null), groups = inGroups(shelf, products), inOrder = groups.flatMap((group) => group.products);
  const [reading, setReading] = useReading(inOrder[0].slug, list, inOrder.map(({ slug }) => slug).join());
  const at = Math.max(0, inOrder.findIndex(({ slug }) => slug === reading));

  return (
    <Laid seed={19} lean={1}>
      <div className={s.slip} style={EDGES}>
        <Ink className={s.pink} />
        <div className={s.side} aria-hidden>
          <div className={s.view}>
            <div className={s.lift}><div className={s.white} /></div>
            <div className={s.photos}>
              {/* The one before and the one after are ready before you get there */}
              {inOrder.map((product, place) => Math.abs(place - at) <= 1 && (
                <div key={product.slug} data-shown={place === at || undefined}><FoodPicture product={product} frame={{ phone: [100, 52], wide: [44, 56] }} eager /></div>
              ))}
            </div>
          </div>
        </div>
        <div ref={list} className={s.list}>
          {groups.map(({ category, products: items }) => (
            <section key={category.slug} aria-labelledby={`kind-${category.slug}`}>
              <h2 id={`kind-${category.slug}`}>{t(category.name)}</h2>
              <ul>
                {items.map((product) => (
                  <li key={product.slug} data-slug={product.slug} data-reading={product.slug === inOrder[at].slug || undefined}
                    onPointerEnter={(event) => event.pointerType === "mouse" && setReading(product.slug)} onFocus={() => setReading(product.slug)}>
                    <h3><Link href={hrefOf(product.slug)}>{t(product.name)}</Link></h3>
                    <p>{product.size && <span>{t(product.size)}</span>} <Was product={product} /></p>
                    <b>{price(product.price)}</b>
                    <Stepper product={product} />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Laid>
  );
}
