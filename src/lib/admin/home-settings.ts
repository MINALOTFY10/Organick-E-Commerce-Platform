/** The home page settings as they are right now (the shop's copy is cached for a few minutes). Server side only. */

import { apiSend } from "@/lib/api/client";
import type { components } from "@/lib/api/schema";

export const getCurrentHomeSettings = () =>
  apiSend<components["schemas"]["HomeSettingsDto"]>("GET", "/api/v{version}/home-settings");
