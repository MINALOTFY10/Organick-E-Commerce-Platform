import { ButtonLink } from "@/components/form/button";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import type { MakerId } from "@/lib/shop/makers";
import { useLang } from "@/lib/shop/use-lang";
import { SAY } from "../../_parts/say";
import s from "./craft.module.css";
import { CRAFTS } from "./crafts";

/** How this kind of food is made, printed on a sheet of wrapping paper. */
export function Craft({ maker }: { maker: MakerId }) {
  const { t } = useLang();
  const { title, text } = CRAFTS[maker];
  return (
    <Laid seed={37} lean={-1}>
      <section className={s.craft} data-ground="pink" aria-labelledby="craft">
        <Ink className={s.pink} />
        <h2 id="craft">{t(title)}</h2>
        <div className={s.text}>
          {text.map((one) => <p key={one.en}>{t(one)}</p>)}
          <ButtonLink kind="second" href="/makers">{t(SAY.all)}</ButtonLink>
        </div>
      </section>
    </Laid>
  );
}
