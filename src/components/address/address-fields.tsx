/** The inputs of one address, shared by the address book and checkout. */

import type { Address } from "@/lib/account/account";

const INPUT =
  "w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-(--secondary-color) focus:border-transparent";

const FIELDS = [
  { name: "fullName", label: "Full name", max: 100, autoComplete: "name", required: true },
  { name: "phone", label: "Phone", max: 20, autoComplete: "tel", required: true },
  { name: "line1", label: "Street address", max: 200, autoComplete: "address-line1", required: true, wide: true },
  { name: "line2", label: "Apartment, floor (optional)", max: 200, autoComplete: "address-line2", wide: true },
  { name: "city", label: "City", max: 100, autoComplete: "address-level2", required: true },
  { name: "governorate", label: "Governorate", max: 100, autoComplete: "address-level1", required: true },
  { name: "postalCode", label: "Postal code (optional)", max: 20, autoComplete: "postal-code" },
] as const;

export default function AddressFields({ values }: { values?: Address }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      {FIELDS.map((field) => (
        <label
          key={field.name}
          className={`block text-xs font-medium text-(--primary-color) ${"wide" in field ? "sm:col-span-2" : ""}`}
        >
          <span className="mb-1 block">{field.label}</span>
          <input
            name={field.name}
            required={"required" in field}
            maxLength={field.max}
            autoComplete={field.autoComplete}
            defaultValue={values?.[field.name] ?? ""}
            className={INPUT}
          />
        </label>
      ))}
    </div>
  );
}
