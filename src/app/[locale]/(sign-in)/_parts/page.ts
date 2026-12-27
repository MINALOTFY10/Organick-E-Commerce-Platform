import type { Metadata } from "next";
import { pageLang } from "@/i18n/page-lang";
import type { Text } from "@/lib/shop/lang";

export interface DoorProps { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> }

/** The title in the tab. Search engines have no business here. */
export const doorMetadata = (title: Text) => async ({ params }: DoorProps): Promise<Metadata> => ({ title: title[await pageLang(params)], robots: { index: false } });

/** Reads the address of the page. An answer that is there two times counts as one. */
export async function answersIn(searchParams: DoorProps["searchParams"]): Promise<Record<string, string | undefined>> {
  return Object.fromEntries(Object.entries(await searchParams).map(([name, value]) => [name, Array.isArray(value) ? value[0] : value]));
}
