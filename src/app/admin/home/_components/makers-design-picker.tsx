"use client";

import Image, { type StaticImageData } from "next/image";
import { useState, useTransition } from "react";
import { Check, ExternalLink } from "lucide-react";
import { chooseMakersDesign } from "@/actions/home-actions";
import { MAKERS_DESIGNS, type MakersDesign } from "@/app/designs/home/_makers/designs";
import breakOut from "../_previews/break-out.jpg";
import open from "../_previews/open.jpg";
import street from "../_previews/street.jpg";

const ABOUT: Record<MakersDesign, { name: string; what: string; picture: StaticImageData }> = {
  Open: { name: "One opens wide", what: "One big maker, the others are strips. Visitors press a strip to open it.", picture: open },
  BreakOut: { name: "Food breaks out", what: "Five tall posters at once. The food lies over the torn paper.", picture: breakOut },
  Street: { name: "Street wall", what: "Tilted posters pasted on a dark blue wall.", picture: street },
};

export function MakersDesignPicker({ chosen }: { chosen: MakersDesign }) {
  const [saving, setSaving] = useState<MakersDesign | null>(null);
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);

  const choose = (design: MakersDesign) => {
    setSaving(design);
    setResult(null);
    startTransition(async () => {
      setResult(await chooseMakersDesign(design));
    });
  };

  return (
    <section aria-labelledby="makers-design" className="space-y-4">
      <h3 id="makers-design" className="text-lg font-semibold text-white">Makers section</h3>
      <ul className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {MAKERS_DESIGNS.map((design) => {
          const { name, what, picture } = ABOUT[design];
          const isChosen = design === chosen;
          return (
            <li
              key={design}
              className={`flex flex-col overflow-hidden rounded-2xl bg-[#1a3d32] border ${isChosen ? "border-[#00ff7f]" : "border-[#2a4d42]"}`}
            >
              <Image src={picture} alt={`The makers section as “${name}”`} sizes="(min-width: 1024px) 33vw, 100vw" className="w-full h-auto" />
              <div className="flex flex-1 flex-col gap-3 p-4 md:p-5">
                <h4 className="text-lg font-bold text-white">{name}</h4>
                <p className="flex-1 text-sm text-gray-300">{what}</p>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => choose(design)}
                    disabled={isChosen || pending}
                    className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium ${
                      isChosen ? "bg-[#0d2820] text-[#00ff7f]" : "cursor-pointer bg-[#00ff7f] text-black hover:bg-[#00ff7f]/90 disabled:cursor-default disabled:opacity-50"
                    }`}
                  >
                    {isChosen && <Check className="w-4 h-4" aria-hidden />}
                    {isChosen ? "On the site now" : pending && saving === design ? "Saving…" : "Use this one"}
                  </button>
                  <a
                    href={`/designs/home?makers=${design}#makers`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-sm text-gray-300 underline-offset-4 hover:text-white hover:underline"
                  >
                    See it full size <ExternalLink className="w-4 h-4" aria-hidden />
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
      <p role="status" className={`min-h-6 text-sm ${result?.success ? "text-[#00ff7f]" : "text-red-400"}`}>{result?.message}</p>
    </section>
  );
}
