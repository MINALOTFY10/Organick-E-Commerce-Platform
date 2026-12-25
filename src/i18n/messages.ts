import type { Lang } from "@/lib/shop/lang";
import ar from "./messages/ar.json";
import en from "./messages/en.json";

/** The words that more than one part of the shop uses. A section keeps its own sentences beside its code. */
export const MESSAGES: Record<Lang, typeof en> = { en, ar };
