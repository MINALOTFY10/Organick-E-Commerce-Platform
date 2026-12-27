import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import s from "./back.module.css";

/** The way back: all the food, or only this kind. */
export function Back({ product, shelf }: { product: ShelfProduct; shelf: Shelf }) {
  const { t } = useLang();
  const copy = useTranslations("shop");
  const kind = shelf.categories.find(({ slug }) => slug === product.category);
  return (
    <nav className={s.back} aria-label={copy("allFood")}>
      <Link href="/products"><ArrowLeft aria-hidden />{copy("allFood")}</Link>
      {kind && <Link href={`/products?in=${kind.slug}`}>{t(kind.name)}</Link>}
    </nav>
  );
}
