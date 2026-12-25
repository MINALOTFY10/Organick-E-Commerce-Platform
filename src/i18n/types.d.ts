import type en from "./messages/en.json";
import type { routing } from "./routing";

// So that a wrong word or language is an error while we write the code
declare module "next-intl" {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof en;
  }
}
