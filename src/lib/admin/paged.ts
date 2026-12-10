/** Reads of the API's paged admin lists (server side only). */

import type { paths } from "@/lib/api/schema";
import { authedSend } from "@/lib/session/authed-send";

interface Page<T> {
  items: T[];
  totalCount: number | string;
  totalPages: number | string;
}

// The largest page the API gives out.
const PAGE_SIZE = 100;

/**
 * Every item of a list. The admin tables search and filter in the browser, which
 * is fine for a shop of this size.
 */
export async function getAllPages<T>(path: keyof paths): Promise<T[]> {
  const items: T[] = [];
  for (let page = 1; ; page++) {
    const result = await authedSend<Page<T>>("GET", path, { query: { page, pageSize: PAGE_SIZE } });
    items.push(...result.items);
    if (page >= Number(result.totalPages)) return items;
  }
}

/** How many items match, without loading them. */
export async function countItems(path: keyof paths, filter: Record<string, string> = {}): Promise<number> {
  const result = await authedSend<Page<unknown>>("GET", path, { query: { ...filter, pageSize: 1 } });
  return Number(result.totalCount);
}
