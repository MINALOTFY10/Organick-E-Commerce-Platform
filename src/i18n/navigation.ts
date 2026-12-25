import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Use this Link and this router inside the shop. They keep the language in the address. */
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
