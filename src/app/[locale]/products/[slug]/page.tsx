import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { generateMetadata as lostPage } from "@/app/[locale]/not-found";
import { pageLang } from "@/i18n/page-lang";
import { getSaid } from "@/lib/api/said";
import { getFromShelf } from "@/lib/api/shelf";
import { sharing } from "@/lib/share";
import { ProductPage } from "../_page/product-page";
import { asScript, pictureOf, productData } from "./product-data";

type Props = { params: Promise<{ locale: string; slug: string }> };

const pathOf = (slug: string) => `products/${encodeURIComponent(slug)}`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [lang, { slug }] = await Promise.all([pageLang(params), params]);
  const found = await getFromShelf(slug);
  if (!found) return lostPage();
  const { name, about } = found.product, path = pathOf(slug), photo = pictureOf(found.product);
  return {
    title: name[lang], description: about[lang],
    alternates: { canonical: `/${lang}/${path}`, languages: { en: `/en/${path}`, ar: `/ar/${path}` } },
    ...sharing(lang, photo ? { url: photo, alt: name[lang] } : undefined),
  };
}

export default async function Page({ params }: Props) {
  const [lang, { slug }] = await Promise.all([pageLang(params), params]);
  const found = await getFromShelf(slug);
  if (!found) notFound();
  const said = await getSaid(found.product.id);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: asScript(productData(found.product, lang, said)) }} />
      <ProductPage {...found} said={said} />
    </>
  );
}
