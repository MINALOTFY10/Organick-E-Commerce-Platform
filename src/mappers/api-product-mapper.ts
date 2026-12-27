import { toCents } from "@/lib/constants/currency";

/**
 * The API sends decimal EGP, where `price` is what the customer pays and
 * `compareAtPrice` is the higher "was" price. The admin works in integer piastres,
 * where `price` is the original price and `salePrice` the discounted one.
 */
export function toPrices(selling: number | string, compareAt: number | string | null) {
  return compareAt === null
    ? { price: toCents(selling), salePrice: null }
    : { price: toCents(compareAt), salePrice: toCents(selling) };
}
