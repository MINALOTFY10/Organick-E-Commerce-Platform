/**
 * Turns the admin product form into what the API expects.
 *
 * The form has "price" (normal) and "sale price" (discounted, 0 for none).
 * The API has `price` (what the customer pays) and `compareAtPrice` (the "was" price).
 */

export interface ProductFormValues {
  name: string;
  summary: string;
  description: string;
  categoryId: string;
  imageUrl: string;
  imageAltText: string;
  price: string;
  salePrice: string;
  stock: string;
}

export interface Pricing {
  price: number;
  compareAtPrice: number | null;
}

export function readProductInput(form: ProductFormValues) {
  const details = {
    name: form.name.trim(),
    summary: form.summary.trim(),
    description: form.description.trim(),
    categoryId: form.categoryId,
    imageUrl: form.imageUrl.trim(),
    imageAltText: form.imageAltText.trim() || form.name.trim(),
  };

  if (Object.values(details).some((value) => !value)) {
    throw new Error("Please fill in every required field.");
  }

  const price = Number(form.price);
  const salePrice = Number(form.salePrice || 0);
  const stock = Number(form.stock);

  if (!(price > 0)) throw new Error("The price must be more than 0.");
  if (salePrice < 0 || salePrice >= price) throw new Error("The sale price must be lower than the price.");
  if (form.stock.trim() === "" || !Number.isInteger(stock) || stock < 0) {
    throw new Error("Stock must be a whole number, 0 or more.");
  }

  const pricing: Pricing =
    salePrice > 0 ? { price: salePrice, compareAtPrice: price } : { price, compareAtPrice: null };

  return { details, pricing, stock };
}

export function priceChanged(before: Pricing, after: Pricing): boolean {
  return before.price !== after.price || before.compareAtPrice !== after.compareAtPrice;
}
