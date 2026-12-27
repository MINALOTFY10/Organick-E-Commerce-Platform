"use client";

import { useState } from "react";
import { cancelOrder } from "@/actions/account-order-actions";
import { Button, ButtonLink } from "@/components/form/button";
import { Message } from "@/components/form/message";
import { Trouble } from "@/components/form/trouble";
import { usePress } from "@/components/form/use-send";
import { OrderAgain } from "@/components/order/order-again";
import { OrderSheet, type ShownOrder } from "@/components/order/order-sheet";
import { CASH } from "@/components/order/say";
import { isComing } from "@/components/order/status";
import { useLiveStatus } from "@/components/order/use-live-status";
import { useShop } from "@/components/shop/shop-provider";
import { Link } from "@/i18n/navigation";
import { opensLater } from "@/lib/shop/hours";
import type { Text } from "@/lib/shop/lang";
import { useLang } from "@/lib/shop/use-lang";
import s from "./order-page.module.css";

const SAY = {
  all: { en: "All my orders", ar: "كل طلباتي" },
  note: { en: "Your word for the driver:", ar: "كلمتك للطيار:" },
  cancel: { en: "Cancel this order", ar: "الغي الطلب" },
  sure: { en: "Cancel it for real?", ar: "متأكد إنك عايز تلغيه؟" },
  sureText: { en: "Then nobody comes, and you pay nothing.", ar: "محدش هييجي، ومش هتدفع حاجة." },
  yes: { en: "Yes, cancel it", ar: "أيوه الغيه" },
  no: { en: "No, I want it", ar: "لأ عايزه" },
  missed: { en: "We came to your door, and nobody opened. Do you still want it? Order it again.", ar: "جينالك ومحدش فتح. لسه عايزه؟ اطلبه تاني." },
  how: { en: "How was it?", ar: "كان عامل إيه؟" },
} satisfies Record<string, Text>;
const REFUSED = { title: { en: "It is too late to cancel", ar: "فات وقت الإلغاء" }, text: { en: "We are wrapping it already.", ar: "إحنا بنلفه خلاص." } };

/** It asks one time more, because this cannot be undone. */
function Cancel({ id }: { id: string }) {
  const { t } = useLang();
  const [asks, setAsks] = useState(false);
  const { send, busy, result } = usePress(() => cancelOrder(id));
  if (!asks) return <Button kind="quiet" onClick={() => setAsks(true)}>{t(SAY.cancel)}</Button>;
  return (
    <>
      <Message kind="info" title={t(SAY.sure)}>{t(SAY.sureText)}</Message>
      <Trouble result={result} refused={REFUSED} />
      <div className={s.ways}><Button kind="danger" busy={busy} onClick={send}>{t(SAY.yes)}</Button><Button kind="quiet" onClick={() => setAsks(false)}>{t(SAY.no)}</Button></div>
    </>
  );
}

interface OrderPageProps { id: string; status: string; title: Text; at: string; note: string | null; order: ShownOrder; /** What the shop still sells of it. */ food: { slug: string; name: Text }[] }

/** One order of the account: where it is, and what the customer can do with it. */
export function OrderPage({ id, status, title, at, note, order, food }: OrderPageProps) {
  const { t, date } = useLang();
  const { open, hours } = useShop(), left = status === "Shipped";
  useLiveStatus(id, status);
  return (
    <OrderSheet {...order} title={title} rolls={isComing(status)} left={left}>
      <p>{date(at)}</p>
      {note && <p>{t(SAY.note)} <bdi>{note}</bdi></p>}
      {isComing(status) && !left && !open && <p>{t(opensLater(hours.opens))}</p>}
      {isComing(status) && <p>{t(CASH)}</p>}
      {status === "NotDelivered" && <p>{t(SAY.missed)}</p>}
      {status === "Delivered" && food.length > 0 && (
        <div className={s.how}>
          <h2>{t(SAY.how)}</h2>
          <ul>{food.map(({ slug, name }) => <li key={slug}><Link href={`/products/${slug}#say`}>{t(name)}</Link></li>)}</ul>
        </div>
      )}
      <OrderAgain id={id} />
      {status === "Pending" && <Cancel id={id} />}
      <ButtonLink href="/account" kind="quiet">{t(SAY.all)}</ButtonLink>
    </OrderSheet>
  );
}
