"use client";

/**
 * Controls that behave the same everywhere. They carry no look of their own:
 * each design styles them from its own CSS file.
 */

import Image, { type ImageLoaderProps } from "next/image";
import { useId } from "react";
import type { Product } from "./catalog";
import { AREAS } from "./delivery";
import { useShop } from "./shop-provider";
import type { Payment } from "./use-checkout";

const CLOUD = "https://res.cloudinary.com/db5l8tzgk/image/upload";
const plain = ({ src, width }: ImageLoaderProps) => `${CLOUD}/f_auto,q_auto,w_${width}/${src}`;
/** Cuts the empty space around the item, so it can stand on something. */
export const trimmed = ({ src, width }: ImageLoaderProps) => `${CLOUD}/e_trim:10/f_auto,q_auto,w_${width}/${src}`;

export function Photo({
  product, sizes, trim = false, eager = false, className,
}: { product: Product; sizes: string; trim?: boolean; eager?: boolean; className?: string }) {
  const { t } = useShop();
  return (
    <Image
      loader={trim ? trimmed : plain}
      src={product.photo}
      alt={t(product.name)}
      width={600}
      height={600}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className={className}
    />
  );
}

/** Shows "Add" until the item is in the basket, then minus, amount and plus. */
export function Quantity({ product, className, addLabel }: { product: Product; className: string; addLabel?: React.ReactNode }) {
  const { copy, t, number, quantityOf, setQuantity } = useShop();
  const quantity = quantityOf(product.slug);
  const name = t(product.name);

  if (quantity === 0) {
    return (
      <div className={className} data-empty>
        <button type="button" onClick={() => setQuantity(product.slug, 1)} aria-label={`${copy.addToBasket}: ${name}`}>
          {addLabel ?? copy.add}
        </button>
      </div>
    );
  }
  return (
    <div className={className} role="group" aria-label={`${copy.inBasket}: ${name}`}>
      <button type="button" onClick={() => setQuantity(product.slug, quantity - 1)} aria-label={`${copy.less}: ${name}`}>−</button>
      <output>{number(quantity)}</output>
      <button type="button" onClick={() => setQuantity(product.slug, quantity + 1)} aria-label={`${copy.more}: ${name}`}>+</button>
    </div>
  );
}

export function LangButton({ className }: { className?: string }) {
  const { lang, copy, switchLang } = useShop();
  return (
    <button type="button" onClick={switchLang} className={className} lang={lang === "ar" ? "en" : "ar"}>
      {copy.otherLang}
    </button>
  );
}

export function AreaSelect({ className, label }: { className?: string; label?: string }) {
  const { area, setArea, copy, t } = useShop();
  return (
    <label className={className}>
      <span>{label ?? copy.deliverTo}</span>
      <select value={area.id} onChange={(event) => setArea(event.target.value)}>
        {AREAS.map((item) => (
          <option key={item.id} value={item.id}>{t(item.name)}</option>
        ))}
      </select>
    </label>
  );
}

interface FieldProps {
  label: string;
  name: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  className?: string;
  hint?: string;
  type?: "text" | "tel";
  autoComplete?: string;
}

export function Field({ label, name, value, error, onChange, className, hint, type = "text", autoComplete }: FieldProps) {
  const id = useId();
  return (
    <div className={className} data-invalid={error ? "" : undefined}>
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        placeholder={hint}
        autoComplete={autoComplete}
        maxLength={200}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && <p id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
}

export function PaymentChoice({ value, onChange, className }: { value: Payment; onChange: (value: Payment) => void; className: string }) {
  const { copy } = useShop();
  const options = [
    { id: "cash" as const, name: copy.cash, note: copy.cashNote },
    { id: "card" as const, name: copy.card, note: copy.cardNote },
  ];
  return (
    <div className={className} role="radiogroup" aria-label={copy.how}>
      {options.map((option) => (
        <label key={option.id}>
          <input type="radio" name="payment" value={option.id} checked={value === option.id} onChange={() => onChange(option.id)} />
          <span>
            <strong>{option.name}</strong>
            <small>{option.note}</small>
          </span>
        </label>
      ))}
    </div>
  );
}
