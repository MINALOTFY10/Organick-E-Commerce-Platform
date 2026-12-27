import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { notFound, redirect } from "next/navigation";
import { pageLang } from "@/i18n/page-lang";
import { getMyOrder } from "@/lib/account/account";
import { shownOrder } from "@/lib/account/shown-order";
import { requireAuth } from "@/lib/auth-utils";
import { Thanks } from "./_page/thanks";

type Props = { params: Promise<{ locale: string; order: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const say = await getTranslations({ locale: await pageLang(params), namespace: "shop" });
  return { title: say("thanks"), robots: { index: false } };
}

export default async function Page({ params }: Props) {
  const [lang, { order: id }] = await Promise.all([pageLang(params), params]);
  await requireAuth(`/${lang}/thanks/${id}`);
  const order = await getMyOrder(id);
  if (!order) notFound();
  // Later the order is on its way, at the door or cancelled. The account tells that
  if (order.status !== "Pending") redirect(`/${lang}/account/orders/${order.id}`);
  return <Thanks id={order.id} order={shownOrder(order)} />;
}
