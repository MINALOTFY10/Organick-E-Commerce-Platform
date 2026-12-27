import { SelectField, TextField } from "@/components/form/fields";
import { useShop } from "@/components/shop/shop-provider";
import type { Address } from "@/lib/account/account";
import { useLang } from "@/lib/shop/use-lang";
import { SAY } from "./address-say";

interface AreaFieldProps { hint?: string; value?: string; defaultValue?: string; onChange?: (area: string) => void }

export function AreaField({ hint, value, defaultValue, onChange }: AreaFieldProps) {
  const { t } = useLang();
  const { areas } = useShop();
  return <SelectField name="area" label={t(SAY.area)} hint={hint} options={areas.map(({ id, name }) => ({ value: id, label: t(name) }))} value={value} defaultValue={defaultValue} onChange={(event) => onChange?.(event.target.value)} required />;
}

interface AddressFieldsProps {
  /** What is wrong with each answer. */
  wrong: Record<string, string | undefined>;
  /** An address that the visitor changes. */
  saved?: Pick<Address, "fullName" | "phone" | "line1" | "line2">;
  area: AreaFieldProps;
}

/** The questions of a new address. */
export function AddressFields({ wrong, saved, area }: AddressFieldsProps) {
  const { t } = useLang();
  const street = saved && [saved.line1, saved.line2].filter(Boolean).join(", ");
  return (
    <>
      <TextField name="fullName" label={t(SAY.name)} error={wrong.fullName} defaultValue={saved?.fullName} autoComplete="name" maxLength={100} required />
      <TextField name="phone" label={t(SAY.phone)} type="tel" hint={t(SAY.phoneHint)} error={wrong.phone} defaultValue={saved?.phone} autoComplete="tel" maxLength={20} required />
      <AreaField {...area} />
      <TextField name="street" label={t(SAY.street)} error={wrong.street} defaultValue={street} autoComplete="street-address" maxLength={200} required />
    </>
  );
}
