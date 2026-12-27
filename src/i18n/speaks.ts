import { getLocale } from "next-intl/server";

/** Tells the API which language the visitor reads. It writes its emails in it. */
export const speaks = async () => ({ "Accept-Language": await getLocale() });
