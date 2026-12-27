"use client";

import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/form/button";
import { NoLines } from "@/components/order/no-lines";
import { Sum } from "@/components/order/sum";
import { useOrder } from "@/components/shop/use-order";
import type { Text } from "@/lib/shop/lang";
import type { Shelf } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { itemsOf } from "@/components/order/items";
import { Slip } from "./slip";

const ORDER: Text = { en: "Order it", ar: "اطلبها" };

/** What the visitor took, and what it costs. */
export function Basket({ shelf }: { shelf: Shelf }) {
  const { t } = useLang();
  const copy = useTranslations("shop");
  const { lines, area } = useOrder();
  if (lines.length === 0) return <NoLines title={copy("basket")} />;
  return <Slip items={itemsOf(lines, shelf)} sum={<Sum area={area}><ButtonLink href="/checkout">{t(ORDER)}</ButtonLink></Sum>} />;
}
