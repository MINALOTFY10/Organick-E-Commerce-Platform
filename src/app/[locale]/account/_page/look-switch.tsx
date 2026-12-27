import { useLang } from "@/lib/shop/use-lang";
import { LOOKS, type Look } from "./looks";
import s from "./look-switch.module.css";

/** Only while the owner compares: walks through the versions. */
export function LookSwitch({ look }: { look: Look }) {
  const { lang } = useLang();
  return <nav className={s.switch} aria-label="Versions">{LOOKS.map((one) => <a key={one} href={`/${lang}/account?look=${one}`} aria-current={one === look ? "page" : undefined}>{one}</a>)}</nav>;
}
