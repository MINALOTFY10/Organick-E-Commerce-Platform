/** How wide each name is in the big font, in em. Measured, so that a name can be as large as the page allows. Sheikh Zayed and 6th of October have very deep and very tall letters in Arabic, so they count as wider. */
const WIDE: Record<string, { en: number; ar: number }> = {
  downtown: { en: 4.49, ar: 3.1 }, zamalek: { en: 3.4, ar: 2.44 }, dokki: { en: 2.47, ar: 1.75 }, mohandessin: { en: 5.36, ar: 2.97 }, imbaba: { en: 2.95, ar: 1.64 },
  "garden-city": { en: 4.79, ar: 3.73 }, sayeda: { en: 5.74, ar: 3.87 }, manial: { en: 2.77, ar: 1.57 }, shubra: { en: 2.86, ar: 1.3 }, abbassia: { en: 3.54, ar: 2.4 },
  giza: { en: 1.76, ar: 1.69 }, faisal: { en: 2.21, ar: 1.6 }, haram: { en: 2.72, ar: 1.94 }, maadi: { en: 2.52, ar: 2.15 }, mokattam: { en: 4.18, ar: 1.76 },
  "nasr-city": { en: 3.73, ar: 3.25 }, heliopolis: { en: 4.07, ar: 3.81 }, "ain-shams": { en: 4.27, ar: 2.87 }, "new-cairo": { en: 4.24, ar: 5 }, rehab: { en: 2.57, ar: 2.25 },
  "sheikh-zayed": { en: 5.39, ar: 3.6 }, october: { en: 5.81, ar: 3.8 },
};

/** A new area without a measure gets a safe size: no letter is wider than this. */
const WIDEST_LETTER = 0.57;

export const wideOf = (id: string, name: string, lang: "en" | "ar") => WIDE[id]?.[lang] ?? name.length * WIDEST_LETTER;
