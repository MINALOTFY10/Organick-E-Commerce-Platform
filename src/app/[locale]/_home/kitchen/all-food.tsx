import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import s from "./all-food.module.css";

/** The way from the kitchen to everything that is for sale. Each design gives it a place. */
export function AllFood({ className }: { className: string }) {
  return <Link href="/products" className={`${s.link} ${className}`}>{useTranslations("shop")("allFood")} <ArrowRight aria-hidden /></Link>;
}
