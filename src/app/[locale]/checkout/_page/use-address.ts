import { useState } from "react";
import { useShop } from "@/components/shop/shop-provider";
import { useOrder } from "@/components/shop/use-order";
import type { Address } from "@/lib/account/account";

/** The answer for an address that is not saved yet. */
export const NEW = "new";
/** The API keeps this many for one customer. */
const MOST_ADDRESSES = 10;

/** Which address the order goes to, and in which area it is. */
export function useAddress(addresses: Address[]) {
  const { areas } = useShop();
  const { area, setArea } = useOrder();
  const [choice, setChoice] = useState<string | null>(null);

  // Before a choice: an address in the area of the top bar, or else the usual one
  const usual = addresses.find((address) => address.area === area.id) ?? addresses.find(({ isDefault }) => isDefault) ?? addresses[0];
  const chosen = choice ?? usual?.id ?? NEW;
  const saved = addresses.find(({ id }) => id === chosen);
  const known = areas.find(({ id }) => id === saved?.area);
  return {
    addresses,
    chosen,
    isNew: !saved,
    /** A new address, one from before the areas, and one in an area that the shop left. */
    needsArea: !known,
    /** Where the order goes. */
    to: known ?? area,
    mayAdd: addresses.length < MOST_ADDRESSES,
    choose: (id: string) => {
      setChoice(id);
      const place = areas.find((one) => one.id === addresses.find((address) => address.id === id)?.area);
      if (place) setArea(place.id);
    },
    setArea,
  };
}
