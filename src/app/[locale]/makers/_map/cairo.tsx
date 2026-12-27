import { useTranslations } from "next-intl";
import { tornDisc } from "@/components/paper/torn";
import type { MakerId } from "@/lib/shop/makers";
import { useLang } from "@/lib/shop/use-lang";
import s from "./cairo.module.css";
import drawing from "./drawing.module.css";
import { Roads } from "./north";
import { CLOSE_NILE, SHOP } from "./north-egypt";

const CITY = { en: "Cairo", ar: "القاهرة" };
const EDGES = { "--sheet": tornDisc(23), "--paper": tornDisc(61, 1.6) } as React.CSSProperties;

/** Shubra and Sayeda Zeinab are five kilometres apart: on the big map that is one dot. So the city also lies on the map from nearer by, with the shop in it. */
export function Cairo({ chosen }: { chosen: MakerId }) {
  const { t } = useLang();
  const copy = useTranslations("shop");
  return (
    <>
      <div className={s.beam} />
      <div className={s.city} style={EDGES}>
        <div className={s.white} />
        <div className={s.paper}>
          <svg viewBox="-100 -100 200 200" className={drawing.close} aria-hidden>
            <path d={CLOSE_NILE} className={drawing.banks} />
            <Roads on="cairo" chosen={chosen} />
          </svg>
          <p className={s.name}>{t(CITY)}</p>
          <p className={s.shop} style={{ left: `${50 + SHOP.x / 2}%`, top: `${50 + SHOP.y / 2}%` }}><i /><span>{copy("brand")}</span></p>
        </div>
      </div>
    </>
  );
}
