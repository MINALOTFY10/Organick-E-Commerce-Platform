/** What a valid delivery form looks like. */

import { toLatinDigits } from "./lang";

export type FieldName = "name" | "phone" | "street" | "flat" | "note";
export type Fields = Record<FieldName, string>;
export type FieldError = "errorName" | "errorPhone" | "errorStreet";

export const EMPTY_FIELDS: Fields = { name: "", phone: "", street: "", flat: "", note: "" };

const EGYPT_MOBILE = /^01[0125]\d{8}$/;

export function checkFields(fields: Fields): Partial<Record<FieldName, FieldError>> {
  const errors: Partial<Record<FieldName, FieldError>> = {};
  if (!fields.name.trim()) errors.name = "errorName";
  if (!EGYPT_MOBILE.test(toLatinDigits(fields.phone).replace(/\s/g, ""))) errors.phone = "errorPhone";
  if (!fields.street.trim()) errors.street = "errorStreet";
  return errors;
}
