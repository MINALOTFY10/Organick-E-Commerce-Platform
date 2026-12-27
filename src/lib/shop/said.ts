/** What customers say about one product. */
export interface Said { average: number; count: number; reviews: { id: string; name: string; rating: number; comment: string; at: string }[] }

export const NOTHING_SAID: Said = { average: 0, count: 0, reviews: [] };
