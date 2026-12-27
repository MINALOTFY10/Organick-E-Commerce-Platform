"use server";

import { revalidatePath } from "next/cache";
import { withAdmin } from "@/lib/action-auth";
import { statusLabel, type OrderStatus } from "@/lib/admin/order-status";
import { actionFailure } from "@/lib/api/action-failure";
import { body } from "@/lib/api/body";
import { authedSend } from "@/lib/session/authed-send";
import type { ActionResult } from "@/types/action-result";

const setStatus = (id: string, status: OrderStatus) =>
  authedSend("PUT", "/api/v{version}/admin/orders/{id}/status", { params: { id }, body: body("UpdateStatusRequest", { status }) });

export const updateOrderStatus = withAdmin(
  async (_session, id: string, status: OrderStatus): Promise<ActionResult> => {
    try {
      await setStatus(id, status);
      revalidatePath("/admin/orders", "layout");
      return { success: true, message: "Order status updated." };
    } catch (error) {
      return actionFailure(error);
    }
  },
);

/** Moves each order on its own: one that cannot move does not stop the others. */
export const bulkUpdateOrderStatus = withAdmin(
  async (_session, ids: string[], status: OrderStatus): Promise<ActionResult> => {
    if (!ids.length) return { success: false, message: "No orders selected." };

    const failures: string[] = [];
    for (const id of ids) {
      try {
        await setStatus(id, status);
      } catch (error) {
        failures.push(actionFailure(error).message);
      }
    }
    revalidatePath("/admin/orders", "layout");

    const updated = ids.length - failures.length;
    const summary = `${updated} of ${ids.length} updated to ${statusLabel(status)}.`;
    return failures.length
      ? { success: false, message: `${summary} ${failures[0]}` }
      : { success: true, message: summary };
  },
);
