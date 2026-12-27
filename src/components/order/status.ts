import type { Text } from "@/lib/shop/lang";

/** Where an order is, in the words of the shop. The names are the ones of the API. */
const STATUS: Record<string, Text> = {
  Pending: { en: "We got it", ar: "وصلنا" },
  Confirmed: { en: "Wrapping it", ar: "بنلفه" },
  Shipped: { en: "On its way", ar: "في السكة" },
  Delivered: { en: "It arrived", ar: "وصلك" },
  NotDelivered: { en: "Nobody was there", ar: "محدش هنا" },
  Cancelled: { en: "Cancelled", ar: "اتلغى" },
};

export const statusOf = (status: string): Text => STATUS[status] ?? { en: status, ar: status };

/** The food is not at the door yet, and it still comes. */
export const isComing = (status: string) => ["Pending", "Confirmed", "Shipped"].includes(status);
