import type { Lang, Text } from "../../_shared/lang";
import { grocery, READY } from "../_shared/makers";
import { Shopfront } from "./shopfront";
import s from "./names.module.css";

const SAY: Record<"open" | "area" | "city", Text> = {
  open: { en: "Breakfast at your door by 8:35", ar: "فطارك على الباب ٨:٣٥" },
  area: { en: "Dokki, change", ar: "الدقي، غيّر" },
  city: { en: "Good food has a name on it.", ar: "الأكل الحلو مكتوب عليه اسم صاحبه." },
};

export function Banner({ lang }: { lang: Lang }) {
  return <div className={s.root}><Shopfront lead maker="samir" paint="butter" photo="taameya" goods={[READY.taameya, READY.ful, READY.pickles]} lang={lang} /></div>;
}

export function Home({ lang }: { lang: Lang }) {
  return (
    <div className={s.root}>
      <header className={s.plate}>
        <p className={s.logo}><span lang="ar">أورجانيك</span><span lang="en">Organick</span></p>
        <p className={s.when}><strong>{SAY.open[lang]}</strong><button type="button">{SAY.area[lang]}</button></p>
      </header>
      <div className={s.street}>
        <Shopfront lead maker="samir" paint="butter" photo="taameya" goods={[READY.taameya, READY.ful, READY.pickles]} lang={lang} />
        <Shopfront maker="hoda" paint="teal" photo="whole-wheat-bread" goods={[READY.baladi, grocery("whole-wheat-bread", "hoda"), grocery("cardamom-rusk", "hoda")]} lang={lang} />
        <Shopfront maker="nagy" paint="white" photo="free-range-eggs" goods={[grocery("free-range-eggs", "nagy"), grocery("fresh-cow-milk", "nagy"), grocery("natural-yogurt", "nagy")]} lang={lang} />
        <Shopfront maker="warda" paint="oxblood" photo="forest-honey" goods={[grocery("forest-honey", "warda"), grocery("strawberry-jam", "warda")]} lang={lang} />
      </div>
      <p className={s.city}>{SAY.city[lang]}</p>
    </div>
  );
}
