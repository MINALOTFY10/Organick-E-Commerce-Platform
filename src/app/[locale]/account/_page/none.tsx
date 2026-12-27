import { ButtonLink } from "@/components/form/button";
import { useLang } from "@/lib/shop/use-lang";
import s from "./none.module.css";
import { SAY } from "./say";

/** In the place of the orders, before the first one. */
export function None() {
  const { t } = useLang();
  return <div className={s.none}><h2>{t(SAY.none)}</h2><p>{t(SAY.noneText)}</p><ButtonLink href="/products">{t(SAY.firstOrder)}</ButtonLink></div>;
}
