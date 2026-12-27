import { ApiError } from "@/lib/api/client";
import { getShopData } from "@/lib/api/shop-data";
import { toLatinDigits } from "@/lib/shop/lang";

/** All our areas are in one place. The API wants it on every address. */
const GOVERNORATE = "Greater Cairo";

/** The area with this id. It refuses one that the shop does not go to. */
export async function knownArea(id: string) {
  const area = (await getShopData()).areas.find((one) => one.id === id);
  if (!area) throw new ApiError(404, "This area is not known.");
  return area;
}

/** The answers of the address form, as the API wants them. */
export async function newAddress(answers: FormData) {
  const read = (name: string) => String(answers.get(name) ?? "").trim();
  const area = await knownArea(read("area"));
  return {
    fullName: read("fullName"), phone: toLatinDigits(read("phone")).replace(/\s/g, ""), line1: read("street"),
    city: area.name.en, governorate: GOVERNORATE, area: area.id,
  };
}
