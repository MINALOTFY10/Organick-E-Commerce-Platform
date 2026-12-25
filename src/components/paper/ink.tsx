import Image from "next/image";
import { unsplash } from "@/lib/shop/photos";
import s from "./ink.module.css";

/** A real sheet of folded paper. We print our ink on it. */
const PAPER = "1603484477859-abe6a73f9366";

/** Ink on real paper: give it a background colour and a torn edge. */
export const Ink = ({ className, sizes = "100vw", eager }: { className: string; sizes?: string; eager?: boolean }) => (
  <div className={`${s.ink} ${className}`} aria-hidden>
    <Image loader={unsplash({})} src={PAPER} alt="" fill sizes={sizes} loading={eager ? "eager" : "lazy"} />
  </div>
);
