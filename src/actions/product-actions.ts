"use server";

import { revalidatePath } from "next/cache";
import { withAdmin } from "@/lib/action-auth";
import { actionFailure } from "@/lib/api/action-failure";
import { body } from "@/lib/api/body";
import { priceChanged, readProductInput, type Pricing, type ProductFormValues } from "@/lib/admin/product-input";
import { authedSend } from "@/lib/session/authed-send";
import { slugify } from "@/lib/slug";
import type { ActionResult } from "@/types/action-result";

/** What the edit form showed when it was opened. */
export interface LoadedProduct {
  id: string;
  pricing: Pricing;
  stock: number;
}

async function mutate(change: () => Promise<unknown>, message: string): Promise<ActionResult> {
  try {
    await change();
    // Products appear all over the shop, so everything cached is thrown away.
    revalidatePath("/", "layout");
    return { success: true, message };
  } catch (error) {
    return actionFailure(error);
  }
}

async function createFromForm({ details, pricing, stock }: ReturnType<typeof readProductInput>) {
  const slug = slugify(details.name);
  await authedSend("POST", "/api/v{version}/Products", {
    body: body("CreateProductCommand", {
      ...details,
      slug,
      initialVariant: { sku: slug.toUpperCase().slice(0, 50), ...pricing, stockQuantity: stock, attributes: [] },
    }),
  });
}

/**
 * The API changes details, price and stock separately. Price and stock are sent
 * only when the admin changed them, and stock is sent as a difference, so an
 * order placed while the form was open is not undone.
 */
async function updateFromForm(
  loaded: LoadedProduct,
  { details, pricing, stock }: ReturnType<typeof readProductInput>,
) {
  const params = { id: loaded.id };
  await authedSend("PUT", "/api/v{version}/Products/{id}", {
    params,
    body: body("UpdateProductCommand", { id: loaded.id, ...details }),
  });

  if (priceChanged(loaded.pricing, pricing)) {
    await authedSend("PUT", "/api/v{version}/admin/products/{id}/price", { params, body: body("SetPriceRequest", pricing) });
  }
  if (stock !== loaded.stock) {
    await authedSend("POST", "/api/v{version}/admin/products/{id}/stock/adjust", {
      params,
      body: body("AdjustStockRequest", { delta: stock - loaded.stock }),
    });
  }
}

/** Create a product, or update one when `loaded` is given. */
export const saveProduct = withAdmin(
  async (_session, form: ProductFormValues, loaded?: LoadedProduct): Promise<ActionResult> => {
    let input: ReturnType<typeof readProductInput>;
    try {
      input = readProductInput(form);
    } catch (error) {
      return { success: false, message: (error as Error).message };
    }

    if (!loaded && !slugify(input.details.name)) {
      return { success: false, message: "The name needs at least one letter or number (a-z, 0-9)." };
    }

    return loaded
      ? mutate(() => updateFromForm(loaded, input), "Product updated.")
      : mutate(() => createFromForm(input), "Product created.");
  },
);

const removeProduct = (id: string) => authedSend("DELETE", "/api/v{version}/Products/{id}", { params: { id } });

export const deleteProduct = withAdmin(
  async (_session, id: string): Promise<ActionResult> => mutate(() => removeProduct(id), "Product deleted."),
);

export const bulkDeleteProducts = withAdmin(async (_session, ids: string[]): Promise<ActionResult> => {
  if (!ids.length) return { success: false, message: "No products selected." };

  return mutate(async () => {
    for (const id of ids) await removeProduct(id);
  }, `${ids.length} product${ids.length === 1 ? "" : "s"} deleted.`);
});

/** Show a product in the shop, or hide it without deleting it. */
export const setProductActive = withAdmin(async (_session, id: string, active: boolean): Promise<ActionResult> =>
  mutate(
    () =>
      authedSend("POST", active ? "/api/v{version}/Products/{id}/activate" : "/api/v{version}/Products/{id}/deactivate", {
        params: { id },
      }),
    active ? "Product is visible in the shop." : "Product is hidden from the shop.",
  ),
);
