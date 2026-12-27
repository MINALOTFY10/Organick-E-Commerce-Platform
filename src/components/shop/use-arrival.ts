import { useTranslations } from "next-intl";
import { fromTime } from "@/lib/shop/hours";
import { useLang } from "@/lib/shop/use-lang";
import { useShop } from "./shop-provider";

/** When the food comes, in a few words: "25 min", or "from 8 AM" while the shop is closed. */
export function useArrival() {
  const { t, number } = useLang();
  const copy = useTranslations("shop");
  const { open, hours } = useShop();
  return (minutes: number) => (open ? `${number(minutes)} ${copy("minutes")}` : t(fromTime(hours.opens)));
}
