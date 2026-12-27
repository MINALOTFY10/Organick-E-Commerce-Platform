import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Laid } from "@/components/paper/laid";
import { Link } from "@/i18n/navigation";
import type { Maker } from "@/lib/shop/makers";
import { useLang } from "@/lib/shop/use-lang";
import { tone } from "../../_home/makers/maker-parts";
import { MakerScene } from "../../_home/makers/maker-scene";
import type { Story } from "../../_home/makers/stories";
import s from "./maker-poster.module.css";
import { SAY } from "./say";

interface PosterProps {
  story: Story;
  maker: Maker;
  title: "h1" | "h2";
  /** The paper lies on the other side. */
  flip?: boolean;
  /** A few words above the name. */
  before?: string;
}

/** One maker as wide as the screen: the photo, torn paper beside it with the giant name, and the food lies on the paper. On a phone the paper is below. */
export function MakerPoster({ story, maker: { name, place, craft }, title: Title, flip, before }: PosterProps) {
  const { t } = useLang();
  const copy = useTranslations("shop");
  const { className, ...ground } = tone(story.tone), [first, ...rest] = t(name).split(" ");
  return (
    <div className={`${className} ${s.poster}`} {...ground} data-flip={flip || undefined} data-title={Title} data-maker={story.maker}>
      <div className={s.wide}><MakerScene story={story} shape="page" seed={91} /></div>
      <div className={s.tall}><MakerScene story={story} shape="tall" seed={91} /></div>
      <div className={s.words}>
        {before && <p className={s.before}>{before}</p>}
        <Title><span>{first} </span><span>{rest.join(" ")}</span></Title>
        <p>{t(story.line)}</p>
        <p className={s.place}>{t(craft)}{copy("comma")}{t(place)}</p>
        {Title === "h2" && <p className={s.go}>{t(SAY.go)} <ArrowRight aria-hidden /></p>}
      </div>
    </div>
  );
}

/** A poster that leads to the page of its maker. It is torn along its top and lies over what is above it. */
export const PosterLink = ({ seed, lean, ...poster }: Omit<PosterProps, "title"> & { seed: number; lean: 1 | -1 }) => (
  <Laid seed={seed} lean={lean}>
    <Link href={`/makers/${poster.story.maker}`} className={s.link}><MakerPoster {...poster} title="h2" /></Link>
  </Laid>
);
