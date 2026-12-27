import { Link } from "@/i18n/navigation";
import s from "./choice.module.css";

/** Only while the owner compares. When one is chosen, this folder and the other version go. */
export const LOOKS = ["Map", "Posters"] as const;
export type Look = (typeof LOOKS)[number];

export const lookFrom = (look?: string | string[]): Look => LOOKS.find((one) => one === look) ?? LOOKS[0];

export const Choice = ({ look }: { look: Look }) => (
  <nav className={s.choice} aria-label="Versions">
    {LOOKS.map((one) => <Link key={one} href={`/makers?look=${one}`} aria-current={one === look ? "page" : undefined}>{one}</Link>)}
  </nav>
);
