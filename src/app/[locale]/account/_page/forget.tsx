import { X } from "lucide-react";
import { setFavourite } from "@/actions/favourite-actions";
import { usePress } from "@/components/form/use-send";
import { useLang } from "@/lib/shop/use-lang";
import s from "./forget.module.css";
import { SAY } from "./say";

/** On a crate of food that the customer likes: takes it out of the list. */
export function Forget({ id, name }: { id: string; name: string }) {
  const { t } = useLang();
  const { send, busy } = usePress(() => setFavourite(id, false), { leaves: true });
  return <button type="button" className={s.forget} aria-label={`${t(SAY.notLiked)} ${name}`} aria-disabled={busy || undefined} onClick={send}><X size={22} aria-hidden /></button>;
}
