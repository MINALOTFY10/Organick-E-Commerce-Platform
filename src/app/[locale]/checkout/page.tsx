import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { pageLang } from "@/i18n/page-lang";
import { getAddresses } from "@/lib/account/account";
import { getShelf } from "@/lib/api/shelf";
import { requireAuth } from "@/lib/auth-utils";
import { Checkout } from "./_page/checkout";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const say = await getTranslations({ locale: await pageLang(params), namespace: "shop" });
  return { title: say("checkout"), robots: { index: false } };
}

export default async function Page({ params }: Props) {
  await requireAuth(`/${await pageLang(params)}/checkout`);
  const [addresses, { products }] = await Promise.all([getAddresses(), getShelf()]);
  // Only what the page shows: the names of the food, and the addresses
  return <Checkout names={Object.fromEntries(products.map(({ slug, name }) => [slug, name]))} addresses={addresses} />;
}
