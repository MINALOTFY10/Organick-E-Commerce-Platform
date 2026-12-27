import { Choices } from "@/components/form/choices";
import { LongField } from "@/components/form/fields";
import { AddressFields, AreaField } from "@/components/order/address-fields";
import { SAY as ADDRESS } from "@/components/order/address-say";
import { useShop } from "@/components/shop/shop-provider";
import { useLang } from "@/lib/shop/use-lang";
import { SAY } from "./say";
import { NEW, type useAddress } from "./use-address";
import s from "./checkout.module.css";

interface WhereProps { address: ReturnType<typeof useAddress>; /** What is wrong with each answer. */ wrong: Record<string, string | undefined> }

/** The questions: a saved address or a new one, and a word for the driver. */
export function Where({ address: { addresses, chosen, isNew, needsArea, to, mayAdd, choose, setArea }, wrong }: WhereProps) {
  const { t } = useLang();
  const { areas } = useShop();
  const nameOf = (id: string | null) => areas.find((area) => area.id === id)?.name;
  const area = { value: to.id, onChange: setArea };
  return (
    <>
      {addresses.length > 0 && (
        <div className={s.across}>
          <Choices
            name="addressId" label={t(SAY.which)} value={chosen} onChange={choose}
            options={[
              ...addresses.map(({ id, line1, city, fullName, area }) => ({ value: id, label: line1, note: `${nameOf(area) ? t(nameOf(area)!) : city} · ${fullName}` })),
              ...(mayAdd ? [{ value: NEW, label: t(SAY.another) }] : []),
            ]}
          />
        </div>
      )}
      {isNew ? <AddressFields wrong={wrong} area={area} /> : needsArea && <AreaField {...area} hint={t(ADDRESS.areaHint)} />}
      <div className={s.across}><LongField name="note" label={t(SAY.note)} hint={t(SAY.noteHint)} maxLength={500} rows={2} /></div>
    </>
  );
}
