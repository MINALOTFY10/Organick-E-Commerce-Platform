import Image from "next/image";
import type { Maker, MakerId } from "@/lib/shop/makers";
import { unsplash } from "@/lib/shop/photos";
import { useLang } from "@/lib/shop/use-lang";
import type { Story } from "../../_home/makers/stories";
import { SMALL } from "./food";
import { SPOTS } from "./north-egypt";
import s from "./place-name.module.css";

interface PlaceNameProps { story: Story; maker: Maker; chosen: boolean; choose: (maker: MakerId) => void }

/** A place on the map: the food lies where it is made, with the name of the place next to it. Both can be pressed. */
export function PlaceName({ story: { maker: id, photo }, maker: { name, place }, chosen, choose }: PlaceNameProps) {
  const { t } = useLang();
  const { on, x, y } = SPOTS[id], cut = SMALL[id];
  return (
    <label className={s.place} data-on={on} data-maker={id} style={{ "--x": x, "--y": y } as React.CSSProperties}>
      <input type="radio" name="maker" checked={chosen} onChange={() => choose(id)} />
      <span className={s.food}><Image loader={unsplash({ cut })} src={photo.id} alt="" fill sizes="(min-width: 60rem) 8vw, 18vw" style={{ filter: `brightness(${photo.light ?? 1})` }} /></span>
      <span className={s.words}><b>{t(place)}</b> <small>{t(name)}</small></span>
    </label>
  );
}
