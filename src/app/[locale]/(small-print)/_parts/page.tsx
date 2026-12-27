import type { Metadata } from "next";
import { pageLang } from "@/i18n/page-lang";
import { SmallPrint, type SmallPrintPage } from "./small-print";

interface Props { params: Promise<{ locale: string }> }

/** Both pages are the same, only their texts are not. */
export function smallPrintPage(path: string, page: SmallPrintPage) {
  async function generateMetadata({ params }: Props): Promise<Metadata> {
    const lang = await pageLang(params);
    return { title: page.title[lang], description: page.about[lang], alternates: { canonical: `/${lang}/${path}`, languages: { en: `/en/${path}`, ar: `/ar/${path}` } } };
  }
  async function Page({ params }: Props) {
    await pageLang(params);
    return <SmallPrint page={page} />;
  }
  return { generateMetadata, Page };
}
