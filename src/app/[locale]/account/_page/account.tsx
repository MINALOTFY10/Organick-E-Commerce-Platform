"use client";

import { Ink } from "@/components/paper/ink";
import { Laid } from "@/components/paper/laid";
import { Crates } from "@/components/shop/crates";
import type { Address } from "@/lib/account/account";
import type { PastOrder } from "@/lib/account/past-orders";
import type { ShelfProduct } from "@/lib/shop/shelf";
import { useLang } from "@/lib/shop/use-lang";
import s from "./account.module.css";
import { Addresses } from "./addresses";
import { Forget } from "./forget";
import { LookSwitch } from "./look-switch";
import type { Look } from "./looks";
import { Pager } from "./pager";
import { hello, SAY } from "./say";
import { Table } from "./table";
import { Tickets } from "./tickets";
import { You } from "./you";

const LOOK = { Table, Tickets };

interface AccountProps { name: string; email: string; orders: PastOrder[]; page: number; pages: number; liked: ShelfProduct[]; addresses: Address[]; look: Look }

/** Everything of one customer on one page: what they ordered, what they like, where they live and who they are. */
export function Account({ name, email, orders, page, pages, liked, addresses, look }: AccountProps) {
  const { t } = useLang();
  const Orders = LOOK[look];
  return (
    <>
      <Orders title={t(hello(name.trim().split(/\s+/)[0]))} orders={orders} pager={<Pager page={page} pages={pages} />} />
      {liked.length > 0 && <Crates id="liked" title={t(SAY.liked)} products={liked} tool={(product) => product.id && <Forget id={product.id} name={t(product.name)} />} />}
      <Laid seed={37} lean={1}>
        <div className={s.rest} data-ground="pink">
          <Ink className={s.pink} />
          <Addresses addresses={addresses} />
          <You name={name} email={email} />
        </div>
      </Laid>
      <LookSwitch look={look} />
    </>
  );
}
