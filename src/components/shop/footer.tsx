"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { hoursInWords } from "@/lib/shop/hours";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import { FoodEdge } from "@/components/paper/food-edge";
import { ORANGE } from "@/components/map/orange";
import { Ink } from "@/components/paper/ink";
import { SEAM, tornTop } from "@/components/paper/torn";
import { unsplash } from "@/lib/shop/photos";
import s from "./footer.module.css";
import { useShop } from "./shop-provider";

const EDGES = { "--sheet": tornTop(SEAM.lean, 59), "--ink": tornTop(SEAM.lean, 83, SEAM.rim) } as React.CSSProperties;

const SAY = {
  pages: { en: "More about the shop", ar: "أكتر عن المحل" },
  pay: { en: "Pay with cash at your door", ar: "ادفع كاش على باب البيت" },
  demo: { en: "A portfolio project. Makers, food, prices and delivery times are examples.", ar: "مشروع تجريبي. أصحاب الأكل والأصناف والأسعار ومواعيد التوصيل أمثلة." },
  photos: { en: "Food photos: Unsplash.", ar: "صور الأكل: Unsplash." },
};

/** The small pages. Nothing else on the site leads to all of them. */
const PAGES: { href: string; name: Text }[] = [
  { href: "/offers", name: { en: "Cheaper today", ar: "أرخص النهارده" } },
  { href: "/makers", name: { en: "Our makers", ar: "أصحاب الأكل" } },
  { href: "/blog", name: { en: "Stories", ar: "حكاوي" } },
  { href: "/contact", name: { en: "Write to us", ar: "اكتبلنا" } },
  { href: "/privacy", name: { en: "Privacy", ar: "الخصوصية" } },
  { href: "/terms", name: { en: "Terms", ar: "الشروط" } },
];

/** The last sheet of wrapping paper, torn along its top and laid over the map. The orange of the map ends here, as the dot of the i (in Arabic, of the ن). */
export function Footer() {
  const { t, lang } = useLang();
  const { hours } = useShop();
  const copy = useTranslations("shop");
  const pathname = usePathname();
  return (
    <footer className={s.footer} style={EDGES}>
      <div className={s.lift}><div className={s.sheet}><Ink className={s.print} /></div></div>
      <p className={s.name}>
        <span>
          {copy("brand")}
          <FoodEdge id="footer-orange" height={ORANGE.size} path={ORANGE.edge} />
          <Image className={s.orange} loader={unsplash(ORANGE)} src={ORANGE.id} alt="" width={ORANGE.size} height={ORANGE.size} sizes="8vw" draggable={false} />
        </span>
      </p>
      <nav className={s.pages} aria-label={t(SAY.pages)}>
        {PAGES.map(({ href, name }) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{t(name)}</Link>)}
      </nav>
      <p>{hoursInWords(hours, lang)}</p>
      <p>{t(SAY.pay)}</p>
      <p className={s.demo}>{t(SAY.demo)} {t(SAY.photos)}</p>
    </footer>
  );
}
