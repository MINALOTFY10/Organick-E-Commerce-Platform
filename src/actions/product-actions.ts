"use server";

import { cache } from "react";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth-utils";
import { withAdmin } from "@/lib/action-auth";
import { tryCatch } from "@/lib/action-utils";
import * as db from "@/lib/data/product";
import type { ActionResult } from "@/types/action-result";

// ── Admin queries ─────────────────────────────────────────────────────────────

/** All products with category + order count — admin product table (cached per render). */
export const getProductsWithCategories = cache(async () => {
  await requireAdmin();
  return db.findProductsWithCategories();
});

/** Stock health breakdown — admin inventory widget. */
export async function getInventoryStats() {
  await requireAdmin();
  return db.findInventoryStats();
}

// ── Admin mutations (decorated — auth is enforced before the function runs) ──

/**
 * Create or update a product.
 * Pass `productId` to update an existing record; omit to create.
 */
export const upsertProduct = withAdmin(
  async (
    _session,
    formData: db.ProductWriteInput,
    productId?: string,
  ): Promise<ActionResult> =>
    tryCatch(async () => {
      const data = db.buildProductData(formData); // throws on invalid input
      if (productId) {
        await db.updateProduct(productId, data);
      } else {
        await db.createProduct(data);
      }
      revalidatePath("/admin/products");
      return productId ? "Product updated." : "Product created.";
    }, "Failed to save product."),
);

/** Delete a product by id. */
export const deleteProduct = withAdmin(
  async (_session, productId: string): Promise<ActionResult> =>
    tryCatch(async () => {
      await db.deleteProduct(productId);
      revalidatePath("/admin/products");
      return "Product deleted.";
    }, "Failed to delete product."),
);

/** Delete multiple products by id. */
export const bulkDeleteProducts = withAdmin(
  async (_session, ids: string[]): Promise<ActionResult> =>
    tryCatch(async () => {
      if (!ids.length) throw new Error("No products selected.");
      await db.bulkDeleteProducts(ids);
      revalidatePath("/admin/products");
      return `${ids.length} product${ids.length === 1 ? "" : "s"} deleted.`;
    }, "Failed to delete products."),
);
