import { useSearchParams } from "next/navigation";
import { ButtonLink } from "@/components/form/button";
import { useLang } from "@/lib/shop/use-lang";
import s from "./account.module.css";
import { SAY } from "./say";

/** The way to older orders, and back. */
export function Pager({ page, pages }: { page: number; pages: number }) {
  const { t } = useLang();
  const asked = useSearchParams();
  if (pages < 2 && page === 1) return null;
  const to = (other: number) => { const query = new URLSearchParams(asked); query.set("page", String(other)); return `/account?${query}`; };
  return (
    <nav className={s.ways} aria-label={t(SAY.orders)}>
      {page > 1 && <ButtonLink href={to(Math.min(page - 1, pages || 1))} kind="quiet">{t(SAY.newer)}</ButtonLink>}
      {page < pages && <ButtonLink href={to(page + 1)} kind="quiet">{t(SAY.older)}</ButtonLink>}
    </nav>
  );
}
