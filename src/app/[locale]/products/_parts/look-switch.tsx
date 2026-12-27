import { usePathname } from "@/i18n/navigation";
import { useLang } from "@/lib/shop/use-lang";
import { LISTS, lookQuery, PAGES, type Looks } from "./looks";
import s from "./look-switch.module.css";

/** Only while the owner compares: walks through the versions. */
export function LookSwitch({ looks }: { looks: Looks }) {
  const pathname = usePathname(), { lang } = useLang();
  const isList = pathname === "/products";
  const others = isList ? LISTS.map((list) => ({ name: list, looks: { ...looks, list } })) : PAGES.map((page) => ({ name: page, looks: { ...looks, page } }));
  return (
    <nav className={s.switch} aria-label="Versions">
      {others.map((one) => (
        <a key={one.name} href={`/${lang}${pathname}?${lookQuery(one.looks)}`} aria-current={one.name === (isList ? looks.list : looks.page) ? "page" : undefined}>{one.name}</a>
      ))}
    </nav>
  );
}
