"use client";

/** Language, delivery area and basket for the previews. */

import { createContext, use, useState, useSyncExternalStore } from "react";
import { MAX_PER_ITEM, SAMPLE_BASKET, setQuantity, summarise, type BasketSummary } from "./basket";
import { basketStore } from "./basket-store";
import { COPY, type Copy } from "./copy";
import { AREAS, type Area } from "./delivery";
import { formatNumber, formatPrice, LANG_COOKIE, type Lang, type Text } from "./lang";

interface Shop {
  lang: Lang;
  dir: "ltr" | "rtl";
  copy: Copy;
  /** Picks the current language. */
  t: (text: Text) => string;
  price: (value: number) => string;
  number: (value: number) => string;
  switchLang: () => void;
  area: Area;
  setArea: (id: string) => void;
  basket: BasketSummary;
  quantityOf: (slug: string) => number;
  setQuantity: (slug: string, quantity: number) => void;
  add: (slug: string, quantity?: number) => void;
  /** Puts the sample items back, so the next preview is not empty. */
  resetBasket: () => void;
}

const ShopContext = createContext<Shop | null>(null);

export function ShopProvider({ initialLang, children }: { initialLang: Lang; children: React.ReactNode }) {
  const [lang, setLang] = useState(initialLang);
  const [areaId, setArea] = useState(AREAS[0].id);
  const items = useSyncExternalStore(basketStore.subscribe, basketStore.read, basketStore.readOnServer);

  const change = (slug: string, quantity: number) => basketStore.write(setQuantity(basketStore.read(), slug, quantity));

  const shop: Shop = {
    lang,
    dir: lang === "ar" ? "rtl" : "ltr",
    copy: COPY[lang],
    t: (text) => text[lang],
    price: (value) => formatPrice(value, lang),
    number: (value) => formatNumber(value, lang),
    switchLang: () => {
      const next: Lang = lang === "ar" ? "en" : "ar";
      document.cookie = `${LANG_COOKIE}=${next}; path=/designs; max-age=31536000; samesite=lax`;
      setLang(next);
    },
    area: AREAS.find((area) => area.id === areaId) ?? AREAS[0],
    setArea,
    basket: summarise(items),
    quantityOf: (slug) => items[slug] ?? 0,
    setQuantity: change,
    add: (slug, quantity = 1) => change(slug, Math.min((basketStore.read()[slug] ?? 0) + quantity, MAX_PER_ITEM)),
    resetBasket: () => basketStore.write(SAMPLE_BASKET),
  };

  return <ShopContext value={shop}>{children}</ShopContext>;
}

export function useShop(): Shop {
  const shop = use(ShopContext);
  if (!shop) throw new Error("useShop must be used inside ShopProvider");
  return shop;
}
