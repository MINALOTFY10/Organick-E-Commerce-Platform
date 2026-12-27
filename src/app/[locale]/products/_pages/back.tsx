import { ArrowLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { SAY } from "../_parts/say";
import { useSearchParams } from "next/navigation";
import { looksFrom, lookQuery } from "../_parts/looks";
import s from "./back.module.css";

/** The way back: all the food, or only this kind. */
export function Back({ product, shelf }: { product: ShelfProduct; shelf: Shelf }) {
  const { t } = useLang();
  const query = useSearchParams(), looks = lookQuery(looksFrom({ list: query.get("list") ?? undefined, page: query.get("page") ?? undefined }));
  const kind = shelf.categories.find(({ slug }) => slug === product.category);
  return (
    <nav className={s.back} aria-label={t(SAY.all)}>
      <Link href={`/products?${looks}`}><ArrowLeft aria-hidden />{t(SAY.all)}</Link>
      {kind && <Link href={`/products?in=${kind.slug}&${looks}`}>{t(kind.name)}</Link>}
    </nav>
  );
}
