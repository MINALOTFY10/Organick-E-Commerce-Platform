import { Crates } from "@/components/shop/crates";
import type { Shelf, ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";

const MOST = 3;

/** Food of the same kind that is still there. */
export function More({ product, shelf }: { product: ShelfProduct; shelf: Shelf }) {
  const { lang } = useLang();
  const others = shelf.products.filter((one) => one.category === product.category && one.slug !== product.slug && !one.soldOut).slice(0, MOST);
  const kind = shelf.categories.find(({ slug }) => slug === product.category);
  if (others.length === 0 || !kind) return null;
  return <Crates id="more" title={lang === "ar" ? `${kind.name.ar} كمان` : `More ${kind.name.en.toLowerCase()}`} products={others} />;
}
