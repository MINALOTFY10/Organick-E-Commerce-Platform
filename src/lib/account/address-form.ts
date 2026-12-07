/** The address fields of a submitted form. The API validates them. */
export function readAddress(formData: FormData) {
  const text = (name: string) => String(formData.get(name) ?? "").trim();

  return {
    fullName: text("fullName"),
    phone: text("phone"),
    line1: text("line1"),
    line2: text("line2") || null,
    city: text("city"),
    governorate: text("governorate"),
    postalCode: text("postalCode") || null,
  };
}
