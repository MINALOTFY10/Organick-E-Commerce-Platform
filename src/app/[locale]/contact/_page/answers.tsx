import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/form/button";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { useShop } from "@/components/shop/shop-provider";
import { hoursInWords } from "@/lib/shop/hours";
import type { Destination } from "@/lib/shop/shop-data";
import { useLang } from "@/lib/shop/use-lang";
import s from "./answers.module.css";
import { SAY } from "./say";

/** The areas that take the same time, the nearest first. */
function byMinutes(areas: Destination[]) {
  const minutes = [...new Set(areas.map((area) => area.minutes))].sort((a, b) => a - b);
  return minutes.map((time) => ({ time, areas: areas.filter((area) => area.minutes === time) }));
}

/** What most messages would ask. All of it is what the shop knows now. */
export function Answers() {
  const { t, lang, price, number } = useLang();
  const copy = useTranslations("shop");
  const { fee, minimum, hours, areas } = useShop();
  return (
    <Laid seed={31} lean={-1}>
      <section className={s.answers} data-ground="blue" aria-labelledby="short">
        <Ink className={s.deep} />
        <h2 id="short">{t(SAY.short)}</h2>
        <dl>
          <div className={s.star}><dt>{t(SAY.delivery)}</dt><dd>{price(fee)}</dd></div>
          <div><dt>{t(SAY.open)}</dt><dd>{hoursInWords(hours, lang)}</dd></div>
          <div><dt>{t(SAY.least)}</dt><dd>{price(minimum)} <small>{t(SAY.leastText)}</small></dd></div>
          <div><dt>{t(SAY.order)}</dt><dd><p>{t(SAY.orderText)}</p><ButtonLink href="/account" kind="second">{t(SAY.orders)}</ButtonLink></dd></div>
          <div className={s.places}>
            <dt>{t(SAY.places)}</dt>
            <dd><ul>{byMinutes(areas).map((one) => (
              <li key={one.time}><b>{number(one.time)} <small>{copy("minutes")}</small></b><span>{one.areas.map(({ name }) => t(name)).join(copy("comma"))}</span></li>
            ))}</ul></dd>
          </div>
        </dl>
      </section>
    </Laid>
  );
}
