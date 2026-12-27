import { useState } from "react";
import { deleteAddressAction, saveAddressAction, setDefaultAddressAction } from "@/actions/address-actions";
import { Button } from "@/components/form/button";
import { Trouble } from "@/components/form/trouble";
import { useChecked } from "@/components/form/use-checked";
import { usePress, useSend } from "@/components/form/use-send";
import { AddressFields } from "@/components/order/address-fields";
import { ADDRESS } from "@/components/order/address-rules";
import { MOST_ADDRESSES } from "@/components/order/most-addresses";
import { useShop } from "@/components/shop/shop-provider";
import { useOrder } from "@/components/shop/use-order";
import type { Address } from "@/lib/account/account";
import { useLang } from "@/lib/shop/use-lang";
import s from "./account.module.css";
import { REFUSED, SAY } from "./say";

/** A new address, or one that changes. */
function Form({ saved, close }: { saved?: Address; close: () => void }) {
  const { t } = useLang();
  const { area } = useOrder();
  const { send, busy, result } = useSend(saveAddressAction, { then: close });
  const { wrong, form } = useChecked(ADDRESS, send);
  return (
    <form {...form}>
      {saved && <input type="hidden" name="id" value={saved.id} />}
      <AddressFields wrong={wrong} saved={saved} area={{ defaultValue: saved?.area ?? area.id }} />
      <Trouble result={result} refused={REFUSED.address} />
      <div className={s.ways}><Button type="submit" busy={busy}>{t(SAY.save)}</Button><Button kind="quiet" onClick={close}>{t(SAY.leave)}</Button></div>
    </form>
  );
}

function Door({ address, change }: { address: Address; change: () => void }) {
  const { t } = useLang();
  const { areas } = useShop();
  const first = usePress(() => setDefaultAddressAction(address.id)), away = usePress(() => deleteAddressAction(address.id));
  const area = areas.find(({ id }) => id === address.area);
  return (
    <>
      <h3><bdi>{[address.line1, address.line2].filter(Boolean).join(", ")}</bdi></h3>
      <p>{area ? t(area.name) : address.city} · <bdi>{address.fullName}</bdi> · <bdi dir="ltr">{address.phone}</bdi></p>
      {address.isDefault && <p className={s.first}>{t(SAY.first)}</p>}
      <div className={s.ways}>
        <Button kind="quiet" onClick={change}>{t(SAY.change)}</Button>
        {!address.isDefault && <Button kind="quiet" busy={first.busy} onClick={first.send}>{t(SAY.makeFirst)}</Button>}
        <Button kind="quiet" busy={away.busy} onClick={away.send}>{t(SAY.remove)}</Button>
      </div>
      <Trouble result={first.result ?? away.result} refused={REFUSED.address} />
    </>
  );
}

const NEW = "new";

/** Where the customer lives, and where else we may come. */
export function Addresses({ addresses }: { addresses: Address[] }) {
  const { t } = useLang();
  /** The address that is open to write on. */
  const [open, setOpen] = useState<string>();
  const close = () => setOpen(undefined);
  return (
    <section className={s.part} aria-labelledby="doors">
      <h2 id="doors">{t(SAY.doors)}</h2>
      {addresses.length === 0 && <p>{t(SAY.noDoors)}</p>}
      {addresses.length > 0 && (
        <ul className={s.doors}>
          {addresses.map((address) => <li key={address.id}>{open === address.id ? <Form saved={address} close={close} /> : <Door address={address} change={() => setOpen(address.id)} />}</li>)}
        </ul>
      )}
      {open === NEW ? <Form close={close} /> : addresses.length < MOST_ADDRESSES && <Button kind="second" onClick={() => setOpen(NEW)}>{t(SAY.another)}</Button>}
    </section>
  );
}
