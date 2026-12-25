import { defineRouting } from "next-intl/routing";

/** Every page of the shop has two addresses: /en/… and /ar/… */
export const routing = defineRouting({
  locales: ["en", "ar"],
  defaultLocale: "en",
  // Only a visitor who chooses another language than the browser's gets this cookie. It lasts a year
  localeCookie: { name: "og_lang", maxAge: 60 * 60 * 24 * 365 },
});
