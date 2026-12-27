/** The versions that the owner compares. When one is chosen, this file, look-switch and the other version go. */
export const LOOKS = ["Table", "Tickets"] as const;
export type Look = (typeof LOOKS)[number];

export const lookFrom = (look?: string | string[]): Look => LOOKS.find((one) => one === look) ?? LOOKS[0];
