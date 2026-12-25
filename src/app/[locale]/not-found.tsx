import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { LostPage } from "@/components/shop/lost-page";

const TITLE = { en: "This page does not exist", ar: "الصفحة دي مش موجودة" };

export async function generateMetadata(): Promise<Metadata> {
  return { title: TITLE[await getLocale()] };
}

/** Next.js shows it for every address that no page has, and answers 404. */
export default function NotFound() {
  return <LostPage />;
}
