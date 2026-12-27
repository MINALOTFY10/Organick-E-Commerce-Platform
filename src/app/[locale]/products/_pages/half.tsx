import { Ink } from "@/components/paper/ink";
import { tornBeside, tornFoot } from "@/components/paper/torn";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { letterSize, linesOf } from "../_parts/crates";
import { FoodPicture } from "../_parts/food-picture";
import { Back } from "./back";
import { Facts, TakeIt } from "./facts";
import s from "./half.module.css";

const EDGES = {
  "--foot-edge": `polygon(${tornFoot(37)})`, "--foot-ink": `polygon(${tornFoot(71)})`,
  "--side-edge": `polygon(${tornBeside(0.5, 29)})`, "--side-ink": `polygon(${tornBeside(0.5, 67, 0.7)})`,
} as React.CSSProperties;

/** Half paper, half food. Everything to know, and the button, are on the first screen. */
export function Half({ product, shelf }: { product: ShelfProduct; shelf: Shelf }) {
  const { t, lang } = useLang();
  const lines = linesOf(t(product.name), lang === "ar" ? 15 : 13);
  return (
    <article className={s.half} style={{ ...EDGES, "--size": letterSize(lines, lang) } as React.CSSProperties} data-ground="pink">
      <Ink className={s.pink} eager />
      <div className={s.view}>
        <div className={s.lift}><div className={s.white} /></div>
        <div className={s.photo}><div><FoodPicture product={product} frame={{ phone: [100, 80], wide: [52, 56] }} eager /></div></div>
      </div>
      <div className={s.slip}>
        <Back product={product} shelf={shelf} />
        <h1>{lines.map((line) => <span key={line}>{line} </span>)}</h1>
        <p>{t(product.about)}</p>
        <Facts product={product} />
        <TakeIt product={product} />
      </div>
    </article>
  );
}
