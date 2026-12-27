import { Ink } from "@/components/paper/ink";
import { SHEET_RIM, tornSheet } from "@/components/paper/torn";
import s from "./slip-page.module.css";

interface SlipPageProps {
  title: string;
  /** Fill the screen behind the title. */
  photos: React.ReactNode;
  /** The photo is light, so the title is dark. */
  pale?: boolean;
  children: React.ReactNode;
}

/** A page with one big food photo, a giant title on it, and a torn slip of paper over it. */
export const SlipPage = ({ title, photos, pale, children }: SlipPageProps) => (
  <section className={s.page} data-pale={pale || undefined}>
    <div className={s.photos}><div>{photos}</div></div>
    <h1 style={{ "--longest": Math.max(...title.split(" ").map(({ length }) => length)) } as React.CSSProperties}>{title}</h1>
    <div className={s.slip} data-ground="pink">
      <div className={s.shadow}><div className={s.sheet} style={{ clipPath: `polygon(${tornSheet(17)})` }} /></div>
      <div className={s.sheet} style={{ clipPath: `polygon(${tornSheet(43, SHEET_RIM)})` }}><Ink className={s.pink} sizes="(min-width: 60rem) 50vw, 100vw" /></div>
      {children}
    </div>
  </section>
);
