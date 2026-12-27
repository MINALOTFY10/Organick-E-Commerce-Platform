"use client";

import { fromTime } from "@/lib/shop/hours";
import { useLang } from "@/lib/shop/use-lang";
import s from "./answer.module.css";
import type { Area } from "./cairo";
import { wideOf } from "./wide-names";

interface AnswerProps {
  area: Area;
  /** The shop is closed until this time. */
  opens?: string;
}

/** "Dokki in 25 minutes" in giant letters on the map, or "Dokki from 8 AM" while the shop is closed. */
export function Answer({ area, opens }: AnswerProps) {
  const { t, lang, number } = useLang();
  const name = t(area.name), minutes = number(area.minutes);
  return (
    <h2 aria-live="polite" className={s.answer}>
      <span className={s.name} style={{ "--letters": wideOf(area.id, name, lang) } as React.CSSProperties}>{name}</span>{" "}
      <span className={s.time}>{opens ? t(fromTime(opens)) : lang === "ar" ? `في ${minutes} دقيقة` : `in ${minutes} minutes`}</span>
    </h2>
  );
}
