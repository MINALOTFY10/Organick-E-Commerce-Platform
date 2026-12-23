import type { Lang } from "../../_shared/lang";
import s from "./wrap.module.css";

const BREAD = "M4 30 A26 26 0 0 1 56 30 Z";
const GLASS = "M12 6 H40 L36 52 H16 Z";

/** The printed side of the paper: bread, taameya, eggs and tea in two inks. Where the inks cross, a third colour appears. */
export function PrintedPaper({ id }: { id: string }) {
  return (
    <svg className={s.print} aria-hidden>
      <defs>
        <pattern id={id} width="136" height="128" patternUnits="userSpaceOnUse">
          <g className={s.pink}>
            <circle cx="34" cy="34" r="25" />
            <path d={BREAD} transform="translate(72 8) rotate(18 30 20)" />
            <ellipse cx="36" cy="96" rx="19" ry="25" transform="rotate(-24 36 96)" />
            <path d={GLASS} transform="translate(76 66)" />
          </g>
          <g className={s.blue}>
            <circle cx="39" cy="38" r="25" fill="none" strokeWidth="4" />
            {[[31, 31], [45, 29], [37, 45], [51, 43], [27, 44]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="2.6" stroke="none" />)}
            <path d={BREAD} transform="translate(77 12) rotate(18 30 20)" fill="none" strokeWidth="4" />
            <circle cx="40" cy="100" r="10" stroke="none" />
            <path d="M12 24 H38 L36 52 H16 Z" transform="translate(80 70)" stroke="none" />
            <path d={GLASS} transform="translate(80 70)" fill="none" strokeWidth="4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/** The maker's rubber stamp. The place runs under the name, as on a wax-paper stamp in a shop. */
export function Stamp({ name, place, lang }: { name: string; place: string; lang: Lang }) {
  return <p className={s.stamp} lang={lang}><strong>{name}</strong><span>{place}</span></p>;
}
