import { Choices } from "@/components/form/choices";
import { LongField, SelectField, TextField } from "@/components/form/fields";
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
      {isNew && (
        <>
          <TextField name="fullName" label={t(SAY.name)} error={wrong.fullName} autoComplete="name" maxLength={100} required />
          <TextField name="phone" label={t(SAY.phone)} type="tel" hint={t(SAY.phoneHint)} error={wrong.phone} autoComplete="tel" maxLength={20} required />
        </>
      )}
      {needsArea && <SelectField name="area" label={t(SAY.area)} hint={isNew ? undefined : t(SAY.areaHint)} options={areas.map(({ id, name }) => ({ value: id, label: t(name) }))} value={to.id} onChange={(event) => setArea(event.target.value)} required />}
      {isNew && <TextField name="street" label={t(SAY.street)} error={wrong.street} autoComplete="street-address" maxLength={200} required />}
      <div className={s.across}><LongField name="note" label={t(SAY.note)} hint={t(SAY.noteHint)} maxLength={500} rows={2} /></div>
    </>
  );
}
