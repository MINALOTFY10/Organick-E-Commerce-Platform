import { useTranslations } from "next-intl";
import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { Link } from "@/i18n/navigation";
import type { Maker, MakerId } from "@/lib/shop/makers";
import { useLang } from "@/lib/shop/use-lang";
import { STORIES } from "../../_home/makers/stories";
import s from "./all-five.module.css";

/** Everybody on one sheet, for those who do not want to look on a map. */
export function AllFive({ makers }: { makers: Record<MakerId, Maker> }) {
  const { t } = useLang();
  const copy = useTranslations("shop");
  return (
    <Laid seed={67} lean={-1}>
      <Ink className={s.paper} />
      <ul className={s.all}>
        {STORIES.map(({ maker, line }) => {
          const { name, place, craft } = makers[maker];
          return (
            <li key={maker}>
              <Link href={`/makers/${maker}`}><b>{t(name)}</b> <span>{t(craft)}{copy("comma")}{t(place)}</span> <span>{t(line)}</span></Link>
            </li>
          );
        })}
      </ul>
    </Laid>
  );
}
