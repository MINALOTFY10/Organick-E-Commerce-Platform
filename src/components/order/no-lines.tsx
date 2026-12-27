import { Button, ButtonLink } from "@/components/form/button";
import { Ink } from "@/components/paper/ink";
import { useOrder } from "@/components/shop/use-order";
import { useLang } from "@/lib/shop/use-lang";
import { SAY } from "./say";
import s from "./no-lines.module.css";

/** In the place of the basket when there is nothing in it, or when we do not know that yet. */
export function NoLines({ title }: { title: string }) {
  const { t } = useLang();
  const { shop, refresh } = useOrder();
  return (
    <div className={s.none} data-ground="pink" aria-busy={shop === "waiting" || undefined}>
      <Ink className={s.pink} eager />
      {shop === "waiting" && <h1>{title}</h1>}
      {shop === "answered" && <><h1>{t(SAY.empty)}</h1><p>{t(SAY.emptyText)}</p><ButtonLink href="/products">{t(SAY.add)}</ButtonLink></>}
      {shop === "silent" && <><h1>{t(SAY.silent)}</h1><p>{t(SAY.silentText)}</p><Button onClick={refresh}>{t(SAY.again)}</Button></>}
    </div>
  );
}
