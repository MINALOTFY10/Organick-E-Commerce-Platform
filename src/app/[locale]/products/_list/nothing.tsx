import { Button } from "@/components/form/button";
import { useLang } from "@/lib/shop/use-lang";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { SAY } from "../_parts/say";
import s from "./nothing.module.css";

/** No food fits the search. */
export function Nothing({ onAll }: { onAll: () => void }) {
  const { t } = useLang();
  return (
    <Laid seed={11} lean={1}>
      <div className={s.nothing} data-ground="pink">
        <Ink className={s.pink} />
        <h2>{t(SAY.nothing)}</h2>
        <p>{t(SAY.tryThis)}</p>
        <Button kind="second" onClick={onAll}>{t(SAY.seeAll)}</Button>
      </div>
    </Laid>
  );
}
