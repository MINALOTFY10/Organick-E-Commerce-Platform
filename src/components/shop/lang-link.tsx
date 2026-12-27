"use client";

import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { Link, usePathname } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";

/** The same page in the other language, at the same place on the page. A phone has only room for the short name. */
export function LangLink({ className }: { className?: string }) {
  const copy = useTranslations("shop");
  const other = useLang().lang === "ar" ? "en" : "ar";
  const pathname = usePathname(), query = useSearchParams().toString();
  return <Link href={query ? `${pathname}?${query}` : pathname} locale={other} lang={other} replace scroll={false} className={className} aria-label={copy("otherLang")}><span>{copy("otherLang")}</span><span>{copy("otherLangShort")}</span></Link>;
}
