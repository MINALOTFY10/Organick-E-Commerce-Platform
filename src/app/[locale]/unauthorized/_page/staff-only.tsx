"use client";

import Image from "next/image";
import { ORANGE } from "@/components/map/orange";
import { FoodEdge } from "@/components/paper/food-edge";
import { HOME, linkClass, LostSheet, starClass } from "@/components/shop/lost-sheet";
import { Link } from "@/i18n/navigation";
import { unsplash } from "@/lib/shop/photos";
import { useLang } from "@/lib/shop/use-lang";
import { SAY, TITLE } from "./say";
import s from "./staff-only.module.css";

/** For a customer who opened the admin area. */
export function StaffOnly() {
  const { t } = useLang();
  return (
    <LostSheet
      className={s.staff}
      ink="pink"
      title={t(TITLE)}
      food={
        <div className={s.orange}>
          <FoodEdge id="staff-orange" height={ORANGE.size} path={ORANGE.edge} />
          <Image loader={unsplash(ORANGE)} src={ORANGE.id} alt="" width={ORANGE.size} height={ORANGE.size} sizes="(min-width: 60rem) 46vw, 95vw" loading="eager" draggable={false} style={{ clipPath: "url(#staff-orange)" }} />
        </div>
      }
      star={<Link href="/" className={starClass}><span>{t(HOME)}</span></Link>}
    >
      <p>{t(SAY.door)}</p>
      <Link href="/login?callbackUrl=%2Fadmin" className={linkClass}>{t(SAY.other)}</Link>
    </LostSheet>
  );
}
