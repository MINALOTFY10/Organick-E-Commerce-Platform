import type { Metadata } from "next";
import { connection } from "next/server";
import { pageLang } from "@/i18n/page-lang";
import { inTime } from "@/lib/api/in-time";
import { getServerSession } from "@/lib/auth-utils";
import { Contact } from "./_page/contact";
import { PAGE } from "./_page/say";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pageLang(params);
  return {
    title: PAGE.title[lang], description: PAGE.description[lang],
    alternates: { canonical: `/${lang}/contact`, languages: { en: "/en/contact", ar: "/ar/contact" } },
  };
}

export default async function Page({ params }: Props) {
  await pageLang(params);
  // The name and the email of a customer are on this page, so it is made for each visitor and never kept
  await connection();
  const user = (await inTime(getServerSession(), null))?.user;
  return <Contact name={user?.name} email={user?.email} />;
}
