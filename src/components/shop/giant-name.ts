/** The name of a food in letters as big as its photo allows. */

/** A name of more words stands on more lines, as long as each line stays short. */
export function linesOf(name: string, most = 11): string[] {
  return name.split(" ").reduce<string[]>((lines, word) => {
    const last = lines.at(-1);
    return last !== undefined && last.length + word.length < most ? [...lines.slice(0, -1), `${last} ${word}`] : [...lines, word];
  }, []);
}

/** The size of the letters, in hundredths of the photo's width, so that the longest line fills it. */
export function letterSize(lines: string[], lang: "en" | "ar"): number {
  const longest = Math.max(...lines.map(({ length }) => length));
  return Math.min(lang === "ar" ? 30 : 24, (lang === "ar" ? 178 : 158) / longest);
}
