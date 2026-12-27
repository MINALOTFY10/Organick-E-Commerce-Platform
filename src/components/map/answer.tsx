"use client";

import { useLang } from "@/lib/shop/use-lang";
import s from "./answer.module.css";
import type { Area } from "./cairo";
import { wideOf } from "./wide-names";

/** "Dokki in 25 minutes", in giant letters on the map. */
export function Answer({ area }: { area: Area }) {
  const { t, lang, number } = useLang();
  const name = t(area.name), minutes = number(area.minutes);
  return (
    <h2 aria-live="polite" className={s.answer}>
      <span className={s.name} style={{ "--letters": wideOf(area.id, name, lang) } as React.CSSProperties}>{name}</span>{" "}
      <span className={s.time}>{lang === "ar" ? `في ${minutes} دقيقة` : `in ${minutes} minutes`}</span>
    </h2>
  );
}
