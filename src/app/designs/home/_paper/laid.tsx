import s from "./laid.module.css";
import { SEAM, tornTop } from "./torn";

/** The two edges of a laid sheet: the white paper, and the ink on it. `lean` is the side where the tear stands lower: 1 is the left. */
export const laidEdges = (seed: number, lean: 1 | -1) =>
  ({ "--laid-sheet": tornTop(SEAM.lean * lean, seed), "--laid-ink": tornTop(SEAM.lean * lean, seed + 24, SEAM.rim) });

interface LaidProps { seed: number; lean: 1 | -1; children: React.ReactNode }

/** One section as a sheet of paper: torn along its top, and laid over the section before it. */
export const Laid = ({ seed, lean, children }: LaidProps) => (
  <div className={s.laid} style={laidEdges(seed, lean) as React.CSSProperties} data-laid>
    <div className={s.shadow} aria-hidden><div className={s.white} /></div>
    <div className={s.sheet}>{children}</div>
  </div>
);
