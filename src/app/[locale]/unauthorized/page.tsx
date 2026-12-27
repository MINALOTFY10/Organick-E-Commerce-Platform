import type { Metadata } from "next";
import { pageLang } from "@/i18n/page-lang";
import { TITLE } from "./_page/say";
import { StaffOnly } from "./_page/staff-only";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: TITLE[await pageLang(params)], robots: { index: false } };
}

/** A customer who opened the admin area arrives here, see requireAdmin(). */
export default async function Page({ params }: Props) {
  await pageLang(params);
  return <StaffOnly />;
}
