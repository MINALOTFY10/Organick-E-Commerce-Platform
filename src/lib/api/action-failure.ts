import { ApiError } from "./client";
import type { ActionResult } from "@/types/action-result";

/** Turns a failed API call into a message that is safe to show the visitor. */
export function actionFailure(error: unknown): ActionResult {
  if (error instanceof ApiError && error.status > 0 && error.status < 500) {
    return { success: false, message: error.message, status: error.status };
  }
  console.error("API request failed:", (error as Error).message);
  return { success: false, message: "The server could not be reached. Please try again in a moment.", status: 0 };
}
