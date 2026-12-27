/** The versions that the owner compares. When one is chosen, this file and the others go. */
export const LISTS = ["Wall", "Slip", "Stalls"] as const;
export const PAGES = ["Full", "Half"] as const;

export interface Looks { list: (typeof LISTS)[number]; page: (typeof PAGES)[number] }

type Param = string | string[] | undefined;

export const looksFrom = ({ list, page }: { list?: Param; page?: Param }): Looks => ({
  list: LISTS.find((one) => one === list) ?? LISTS[0],
  page: PAGES.find((one) => one === page) ?? PAGES[0],
});

export const lookQuery = ({ list, page }: Looks) => `list=${list}&page=${page}`;
