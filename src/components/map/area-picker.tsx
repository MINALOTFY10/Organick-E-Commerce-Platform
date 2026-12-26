"use client";

import { Search } from "lucide-react";
import { useState } from "react";
import { normalise } from "@/lib/shop/normalise";
import { useLang } from "@/lib/shop/use-lang";
import { scrap } from "@/components/paper/torn";
import { useShop } from "@/components/shop/shop-provider";
import { useOrder } from "@/components/shop/use-order";
import s from "./area-picker.module.css";

const SAY = {
  find: { en: "Find your area", ar: "دور على منطقتك" },
  none: { en: "We do not deliver there yet. Try the area next to it.", ar: "لسه مش بنوصل هناك. جرب المنطقة اللي جنبها." },
};

const LABEL = { "--scrap": scrap(71) } as React.CSSProperties;

/** The search and the names of all areas. The names are the choice, like in the main banner. */
export function AreaPicker() {
  const { t } = useLang();
  const { areas } = useShop();
  const { area, setArea } = useOrder();
  const [query, setQuery] = useState("");
  const wanted = normalise(query);
  const found = areas.filter(({ name }) => normalise(`${name.en} ${name.ar}`).includes(wanted));
  return (
    <div className={s.picker} style={LABEL}>
      <label className={s.search}>
        <Search size={22} aria-hidden />
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t(SAY.find)} aria-label={t(SAY.find)} />
      </label>
      <div className={s.areas} role="radiogroup" aria-label={t(SAY.find)}>
        {found.map((item) => (
          <label key={item.id}>
            <input type="radio" name="area" checked={item.id === area.id} onChange={() => setArea(item.id)} /><span>{t(item.name)}</span>
          </label>
        ))}
        {found.length === 0 && <p role="status">{t(SAY.none)}</p>}
      </div>
    </div>
  );
}
