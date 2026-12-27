"use client";

import { FoodPicture, isPale } from "@/components/shop/food-picture";
import { SlipPage } from "@/components/shop/slip-page";
import { BUILT_IN_SHELF } from "@/lib/shop/shelf";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import s from "./door.module.css";

/** Every page before the account: one food, giant words, and a slip to write on. */
export function Door({ title, food, children }: { title: Text; food: string; children: React.ReactNode }) {
  const { t } = useLang();
  const product = BUILT_IN_SHELF.products.find(({ slug }) => slug === food)!;
  return (
    <SlipPage title={t(title)} pale={isPale(product)} photos={<FoodPicture product={product} frame={{ phone: [100, 88], wide: [100, 60] }} eager />}>
      <div className={s.door}>{children}</div>
    </SlipPage>
  );
}
