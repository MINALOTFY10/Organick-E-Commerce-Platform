/** How crates fill their rows. No row is like the one before it, and no crate stands alone at the side. */

const TWO = [[7, 5], [5, 7]], THREE = [[4, 5, 3], [3, 5, 4]];

export interface Place {
  /** How many of the twelve columns it takes on a wide screen. */
  columns: number;
  /** Two in a row on a phone. */
  half: boolean;
  /** In the first or the last row, where the paper of the titles lies over it. */
  first: { phone: boolean; wide: boolean };
  last: { phone: boolean; wide: boolean };
}

function wideRows(count: number): number[][] {
  const rows: number[][] = [];
  for (let left = count; left > 0; left -= rows.at(-1)!.length) {
    const at = rows.length;
    rows.push(left === 1 ? [12] : left === 2 || left === 4 || (at % 2 === 0 && left !== 3) ? TWO[(at >> 1) % 2] : THREE[(at >> 1) % 2]);
  }
  return rows;
}

/** On a phone: one wide crate, then two half ones. */
function phoneRows(count: number): number[] {
  const rows: number[] = [];
  for (let left = count; left > 0; left -= rows.at(-1)!) rows.push(left === 2 || (rows.at(-1) === 1 && left > 1) ? 2 : 1);
  return rows;
}

export function placesOf(count: number): Place[] {
  const wide = wideRows(count).flatMap((row, at, rows) => row.map((columns) => ({ columns, first: at === 0, last: at === rows.length - 1 })));
  const phone = phoneRows(count).flatMap((size, at, rows) => Array.from({ length: size }, () => ({ half: size === 2, first: at === 0, last: at === rows.length - 1 })));
  return wide.map(({ columns, first, last }, at) => ({
    columns, half: phone[at].half, first: { phone: phone[at].first, wide: first }, last: { phone: phone[at].last, wide: last },
  }));
}

/** A name of more words stands on more lines, as long as each line stays short. */
export function linesOf(name: string, most = 11): string[] {
  return name.split(" ").reduce<string[]>((lines, word) => {
    const last = lines.at(-1);
    return last !== undefined && last.length + word.length < most ? [...lines.slice(0, -1), `${last} ${word}`] : [...lines, word];
  }, []);
}

/** The size of the letters, in hundredths of the crate's width, so that the longest line fills it. */
export function letterSize(lines: string[], lang: "en" | "ar"): number {
  const longest = Math.max(...lines.map(({ length }) => length));
  return Math.min(lang === "ar" ? 30 : 24, (lang === "ar" ? 178 : 158) / longest);
}
