import type { Metadata } from "next";
import { pageLang } from "@/i18n/page-lang";
import { getAddresses, getFavourites } from "@/lib/account/account";
import { getPastOrders } from "@/lib/account/past-orders";
import { getShelf } from "@/lib/api/shelf";
import { requireAuth } from "@/lib/auth-utils";
import { Account } from "./_page/account";
import { lookFrom } from "./_page/looks";
import { SAY } from "./_page/say";

interface Props { params: Promise<{ locale: string }>; searchParams: Promise<{ page?: string | string[]; look?: string | string[] }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: SAY.title[await pageLang(params)], robots: { index: false } };
}

export default async function Page({ params, searchParams }: Props) {
  const { user } = await requireAuth(`/${await pageLang(params)}/account`);
  const [query, shelf] = await Promise.all([searchParams, getShelf()]);
  const page = Math.max(1, Math.trunc(Number(query.page)) || 1);
  const [{ orders, pages }, addresses, favourites] = await Promise.all([getPastOrders(page, shelf), getAddresses(), getFavourites()]);
  return (
    <Account
      name={user.name} email={user.email} orders={orders} page={page} pages={pages} addresses={addresses} look={lookFrom(query.look)}
      liked={favourites.flatMap(({ slug }) => shelf.products.find((product) => product.slug === slug) ?? [])}
    />
  );
}
