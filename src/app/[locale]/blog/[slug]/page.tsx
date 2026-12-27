import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { asScript } from "@/app/[locale]/products/[slug]/product-data";
import { generateMetadata as lostPage } from "@/app/[locale]/not-found";
import { pageLang } from "@/i18n/page-lang";
import { findPost, findPosts, SILENT } from "@/lib/api/blog";
import { getShelf } from "@/lib/api/shelf";
import { sharing } from "@/lib/share";
import type { Lang } from "@/lib/shop/lang";
import type Blog from "@/types/blog";
import { SAY, wordsIn } from "../_parts/say";
import { Silent } from "../_parts/silent";
import { foodNamedIn } from "../_post/named-food";
import { nextAfter } from "../_post/next-after";
import { Post } from "../_post/post";
import { pictureOf, postData } from "./post-data";

type Props = { params: Promise<{ locale: string; slug: string }> };

const pathOf = (slug: string) => `blog/${encodeURIComponent(slug)}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [lang, { slug }] = await Promise.all([pageLang(params), params]);
  const post = await findPost(slug);
  if (!post) return lostPage();
  if (post === SILENT) return { title: SAY.title[lang], robots: { index: false } };
  const path = pathOf(slug), title = wordsIn(post.title, lang).text, description = wordsIn(post.subtitle, lang).text, photo = pictureOf(post);
  return {
    title, description,
    alternates: { canonical: `/${lang}/${path}`, languages: { en: `/en/${path}`, ar: `/ar/${path}` } },
    ...sharing(lang, photo ? { url: photo, alt: title } : undefined),
  };
}

/** Everything that the page shows, each text in the language in which it stands there. */
const textsOf = ({ title, subtitle, sections }: Blog, lang: Lang) =>
  [title, subtitle, ...sections.flatMap(({ content, items }) => [...(content ? [content] : []), ...items])].map((one) => wordsIn(one, lang));

export default async function Page({ params }: Props) {
  const [lang, { slug }] = await Promise.all([pageLang(params), params]);
  const [post, posts, { products }] = await Promise.all([findPost(slug), findPosts(), getShelf()]);
  if (!post) notFound();
  if (post === SILENT) return <Silent />;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: asScript(postData(post, lang)) }} />
      <Post post={post} food={foodNamedIn(textsOf(post, lang), products)} next={posts === SILENT ? undefined : nextAfter(posts, slug)} />
    </>
  );
}
