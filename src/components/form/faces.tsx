import f from "./form.module.css";
import type { Look } from "./look";

/** Two sheets under a piece: the paper, and the ink on it. */
export const Faces = ({ s }: Pick<Look, "s">) => (
  <>
    <i className={`${f.face} ${s.back}`} aria-hidden />
    <i className={`${f.face} ${s.front}`} aria-hidden />
  </>
);
