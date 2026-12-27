import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { statusOf } from "@/components/order/status";
import { pageLang } from "@/i18n/page-lang";
import { getMyOrder } from "@/lib/account/account";
import { shownOrder } from "@/lib/account/shown-order";
import { getShelf } from "@/lib/api/shelf";
import { requireAuth } from "@/lib/auth-utils";
import { OrderPage } from "./_page/order-page";

interface Props { params: Promise<{ locale: string; order: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = await pageLang(params);
  return { title: lang === "ar" ? "طلبك" : "Your order", robots: { index: false } };
}

export default async function Page({ params }: Props) {
  const [lang, { order: id }] = await Promise.all([pageLang(params), params]);
  await requireAuth(`/${lang}/account/orders/${id}`);
  const [order, { products }] = await Promise.all([getMyOrder(id), getShelf()]);
  if (!order) notFound();
  const bought = order.items.flatMap(({ productId }) => products.find((product) => product.id === productId) ?? []);
  return (
    <OrderPage
      id={order.id} status={order.status} title={statusOf(order.status)} at={order.createdAt} note={order.customerNote} order={shownOrder(order)}
      food={bought.map(({ slug, name }) => ({ slug, name }))}
    />
  );
}
