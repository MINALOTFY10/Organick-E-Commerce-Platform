"use client";

import { BrokenPage, type BrokenProps } from "@/components/shop/broken-page";
import { HOME, linkClass } from "@/components/shop/lost-sheet";
import { Link } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";

/** A page of the shop broke while it was made. The top bar and the footer are still there. */
export default function ErrorPage(props: BrokenProps) {
  const { lang, t } = useLang();
  return <BrokenPage {...props} lang={lang}><Link href="/" className={linkClass}>{t(HOME)}</Link></BrokenPage>;
}
