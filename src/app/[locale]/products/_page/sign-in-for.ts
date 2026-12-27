import type { Lang } from "@/lib/shop/lang";

/** The sign-in page that comes back to this product, and to a place on it. */
export const signInFor = ({ slug }: { slug: string }, lang: Lang, place = "") => `/login?callbackUrl=${encodeURIComponent(`/${lang}/products/${slug}${place}`)}`;
