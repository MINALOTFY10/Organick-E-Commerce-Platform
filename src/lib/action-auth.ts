import { requireAdmin } from "./auth-utils";
import type { Session } from "./session/types";
import type { ActionResult } from "@/types/action-result";

/**
 * Wraps a server action of the admin, so that nobody can forget the check before it runs.
 *
 * Usage:
 *   export const deleteProduct = withAdmin(async (session, productId: string) => { ... });
 *
 * Return type is `TReturn | ActionResult` — on auth failure the decorator
 * short-circuits with an `ActionResult` failure object; otherwise the wrapped
 * function's own return value passes through unchanged.
 */

/**
 * Require the ADMIN role. Redirects to /unauthorized if insufficient.
 */
export function withAdmin<TArgs extends unknown[], TReturn>(
  fn: (session: Session, ...args: TArgs) => Promise<TReturn>,
) {
  return async (...args: TArgs): Promise<TReturn | ActionResult> => {
    const session = await requireAdmin();
    return fn(session, ...args);
  };
}
