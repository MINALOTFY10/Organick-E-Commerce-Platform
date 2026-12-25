"use client";

import { createContext, use } from "react";

/** The names of all pieces that a look paints. form.module.css gives them their place, a look gives them their colour and shape. */
export const LOOK_PARTS = [
  "button", "back", "front", "label", "busy",
  "field", "name", "box", "input", "side", "hint", "error",
  "choices", "choice", "dot", "words", "tick",
  "message",
] as const;

export interface Look {
  s: Record<(typeof LOOK_PARTS)[number], string>;
  /** Torn edges and other values for one piece. The seed is different for every piece, and the same on each visit. */
  edges?: (seed: number) => React.CSSProperties;
}

/** Three looks to choose from, until the owner has chosen one. Then the chosen CSS is used directly and this file goes. */
export const LookContext = createContext<Look | null>(null);

export function useLook(name: string) {
  const look = use(LookContext);
  if (!look) throw new Error("Form parts must be used inside LookContext");
  const seed = [...name].reduce((sum, letter) => (sum * 31 + letter.codePointAt(0)!) % 997, 7);
  return { s: look.s, edges: look.edges?.(seed) };
}
