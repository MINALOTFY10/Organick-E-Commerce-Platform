import s from "./form.module.css";

/** Two sheets under a piece: the paper, and the ink on it. */
export const Faces = () => (
  <>
    <i className={s.back} aria-hidden />
    <i className={s.front} aria-hidden />
  </>
);
