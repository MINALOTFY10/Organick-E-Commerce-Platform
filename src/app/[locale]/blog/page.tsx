import type { Metadata } from "next";
import { pageLang } from "@/i18n/page-lang";
import { findPosts, SILENT } from "@/lib/api/blog";
import { Stories } from "./_list/stories";
import { SAY } from "./_parts/say";
import { Silent } from "./_parts/silent";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pageLang(params);
  return { title: SAY.title[lang], description: SAY.about[lang], alternates: { canonical: `/${lang}/blog`, languages: { en: "/en/blog", ar: "/ar/blog" } } };
}

export default async function Page({ params }: Props) {
  await pageLang(params);
  const posts = await findPosts();
  return posts === SILENT ? <Silent /> : <Stories posts={posts} />;
}
