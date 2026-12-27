import { setFavourite } from "@/actions/favourite-actions";
import { Button, ButtonLink } from "@/components/form/button";
import { Trouble } from "@/components/form/trouble";
import { usePress } from "@/components/form/use-send";
import type { Mine } from "@/lib/shop/mine";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import { REFUSED, SAY } from "../_parts/say";
import { signInFor } from "./sign-in-for";

interface LikeProps { product: ShelfProduct & { id: string }; mine: Mine; change: (part: Partial<Mine>) => void }

/** Keeps the food in the account, under "What you like". */
export function Like({ product, mine: { signedIn, liked }, change }: LikeProps) {
  const { t, lang } = useLang();
  const { send, busy, result } = usePress(() => setFavourite(product.id, !liked), { then: () => change({ liked: !liked }) });
  if (!signedIn) return <ButtonLink href={signInFor(product, lang)} kind="quiet">{t(SAY.like)}</ButtonLink>;
  return <><Button kind="quiet" busy={busy} aria-pressed={liked} onClick={send}>{t(liked ? SAY.liked : SAY.like)}</Button><Trouble result={result} refused={REFUSED} /></>;
}
