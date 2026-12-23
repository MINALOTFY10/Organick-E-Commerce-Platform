import { useShop } from "../../_shared/shop-provider";

const TITLE = { en: "And for the kitchen", ar: "وللمطبخ كمان" };

/** The title of the section, the same in all three designs. The admin page links to its id. */
export function Title() {
  const { t } = useShop();
  return <h2 id="kitchen">{t(TITLE)}</h2>;
}
