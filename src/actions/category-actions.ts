"use server";

import { revalidatePath } from "next/cache";
import { withAdmin } from "@/lib/action-auth";
import { getCurrentCategories } from "@/lib/admin/catalog";
import { actionFailure } from "@/lib/api/action-failure";
import { body } from "@/lib/api/body";
import { authedSend } from "@/lib/session/authed-send";
import { slugify } from "@/lib/slug";
import type { ActionResult } from "@/types/action-result";

interface CategoryForm {
  name: string;
  description: string;
}

async function mutate(change: () => Promise<unknown>, message: string): Promise<ActionResult> {
  try {
    await change();
    // Categories are in the shop's menus, so everything cached is thrown away.
    revalidatePath("/", "layout");
    return { success: true, message };
  } catch (error) {
    return actionFailure(error);
  }
}

async function createCategory(name: string, description: string | null) {
  const categories = await getCurrentCategories();
  const lastPosition = Math.max(0, ...categories.map((c) => Number(c.displayOrder)));

  await authedSend("POST", "/api/v{version}/Categories", {
    body: body("CreateCategoryCommand", { name, slug: slugify(name), description, displayOrder: lastPosition + 1 }),
  });
}

/** Renaming keeps the slug, so existing links to the category still work. */
async function updateCategory(id: string, name: string, description: string | null) {
  const current = (await getCurrentCategories()).find((c) => c.id === id);

  await authedSend("PUT", "/api/v{version}/Categories/{id}", {
    params: { id },
    body: body("UpdateCategoryCommand", { id, name, description, displayOrder: Number(current?.displayOrder ?? 0) }),
  });
}

/** Create a category, or update one when `id` is given. */
export const saveCategory = withAdmin(async (_session, form: CategoryForm, id?: string): Promise<ActionResult> => {
  const name = form.name.trim();
  const description = form.description.trim() || null;

  if (!name || (!id && !slugify(name))) {
    return { success: false, message: "The name needs at least one letter or number (a-z, 0-9)." };
  }

  return id
    ? mutate(() => updateCategory(id, name, description), "Category updated.")
    : mutate(() => createCategory(name, description), "Category created.");
});

/** The API refuses to delete a category that still has products. */
export const deleteCategory = withAdmin(async (_session, id: string): Promise<ActionResult> =>
  mutate(() => authedSend("DELETE", "/api/v{version}/Categories/{id}", { params: { id } }), "Category deleted."),
);
