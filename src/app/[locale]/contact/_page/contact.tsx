"use client";

import Image from "next/image";
import { useState } from "react";
import { SlipPage } from "@/components/shop/slip-page";
import { type FreePhoto, unsplash } from "@/lib/shop/photos";
import { useLang } from "@/lib/shop/use-lang";
import { Answers } from "./answers";
import s from "./contact.module.css";
import type { Letter } from "@/lib/shop/letter";
import { LetterForm } from "./letter-form";
import { SAY } from "./say";
import { Sent } from "./sent";

/** A glass of tea is where talking starts. The cut keeps the whole cup and leaves out the bark beside it. */
const TEA: FreePhoto = { id: "1571934811356-5cc061b6821f", cut: { x: 0, y: 355, width: 3269, height: 2185 } };

/** A page to write to the shop. A customer who is signed in finds the name and the email filled in. */
export function Contact({ name, email }: { name?: string; email?: string }) {
  const { t } = useLang();
  const [letter, setLetter] = useState<Letter>();
  const [writes, setWrites] = useState(true);
  return (
    <>
      <div className={s.contact}>
        <SlipPage title={t(SAY.title)} photos={<Image loader={unsplash(TEA)} src={TEA.id} alt="" fill sizes="(min-width: 60rem) 110vw, 135vw" loading="eager" className={s.tea} draggable={false} />}>
          {letter && !writes
            ? <Sent message={letter.message} again={() => setWrites(true)} />
            : <LetterForm start={letter ? { ...letter, message: "" } : { fullName: name, email }} again={Boolean(letter)} sent={(one) => { setLetter(one); setWrites(false); }} />}
        </SlipPage>
      </div>
      <Answers />
    </>
  );
}
