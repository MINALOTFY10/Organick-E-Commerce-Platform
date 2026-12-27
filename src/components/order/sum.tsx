import { useTranslations } from "next-intl";
import { Button, ButtonLink } from "@/components/form/button";
import { Message } from "@/components/form/message";
import { useShop } from "@/components/shop/shop-provider";
import { useArrival } from "@/components/shop/use-arrival";
import { useOrder } from "@/components/shop/use-order";
import type { Destination } from "@/lib/shop/shop-data";
import { useLang } from "@/lib/shop/use-lang";
import { more, SAY, smallest } from "./say";
import s from "./sum.module.css";

/** What the order costs. */
export function Amounts({ subtotal, delivery, area }: { subtotal: number; delivery: number; area?: Destination }) {
  const { t, price } = useLang();
  const copy = useTranslations("shop");
  const arrival = useArrival();
  return (
    <dl className={s.amounts}>
      <div><dt>{t(SAY.food)}</dt><dd>{price(subtotal)}</dd></div>
      <div><dt>{t(SAY.delivery)}{area && <small>{t(area.name)}{copy("comma")}{arrival(area.minutes)}</small>}</dt><dd>{price(delivery)}</dd></div>
      <div><dt>{t(SAY.total)}</dt><dd>{price(subtotal + delivery)}</dd></div>
    </dl>
  );
}

/** The amounts of the basket and the next step. When the shop cannot take the order yet, it says why and gives the way out. */
export function Sum({ area, children }: { area: Destination; children: React.ReactNode }) {
  const { t, price } = useLang();
  const { minimum } = useShop();
  const { lines, takeOutTheGone, totals: { subtotal, delivery, missing } } = useOrder();
  const someAreGone = lines.some(({ available }) => !available);
  return (
    <div className={s.sum}>
      <Amounts subtotal={subtotal} delivery={delivery} area={area} />
      {someAreGone ? (
        <>
          <Message kind="info" title={t(SAY.gone)}>{t(SAY.goneText)}</Message>
          <Button onClick={takeOutTheGone}>{t(SAY.takeOut)}</Button>
        </>
      ) : missing > 0 ? (
        <>
          <Message kind="info" title={t(more(price(missing)))}>{t(smallest(price(minimum)))}</Message>
          <ButtonLink href="/products">{t(SAY.add)}</ButtonLink>
        </>
      ) : children}
    </div>
  );
}
