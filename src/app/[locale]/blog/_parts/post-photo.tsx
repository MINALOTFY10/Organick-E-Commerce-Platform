"use client";

import Image from "next/image";
import { useState } from "react";
import { Ink } from "@/components/paper/ink";
import { inWidth, isWebAddress } from "./photo-address";
import s from "./post-photo.module.css";

/** The big photo of a post. It fills its frame. When it cannot be shown, there is dark paper in its place. */
export function PostPhoto({ src, sizes, eager }: { src: string; sizes: string; eager?: boolean }) {
  const [gone, setGone] = useState(false);
  if (gone || !isWebAddress(src)) return <Ink className={s.paper} />;
  const hasSizes = inWidth(src, 1) !== src;
  return (
    <Image
      loader={({ src, width }) => inWidth(src, width)} unoptimized={!hasSizes} src={src} alt="" fill sizes={sizes} loading={eager ? "eager" : "lazy"}
      style={{ objectFit: "cover" }} onError={() => setGone(true)} draggable={false}
    />
  );
}
