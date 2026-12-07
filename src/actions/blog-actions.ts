"use server";

import { revalidatePath } from "next/cache";
import { withAdmin } from "@/lib/action-auth";
import { toSections, type BlogForm } from "@/lib/admin/blog-input";
import { actionFailure } from "@/lib/api/action-failure";
import { body } from "@/lib/api/body";
import { authedSend } from "@/lib/session/authed-send";
import type { ActionResult } from "@/types/action-result";

async function mutate(change: () => Promise<unknown>, message: string): Promise<ActionResult> {
  try {
    await change();
    // Posts also appear on the home page, so everything cached is thrown away.
    revalidatePath("/", "layout");
    return { success: true, message };
  } catch (error) {
    return actionFailure(error);
  }
}

export const createBlog = withAdmin(
  async (_session, form: BlogForm, publish: boolean): Promise<ActionResult> =>
    mutate(
      () =>
        authedSend("POST", "/api/v{version}/admin/blog", {
          // No slug: the API builds one from the title.
          body: body("CreateBlogCommand", { ...form, slug: null, sections: toSections(form.sections), publish }),
        }),
      publish ? "Post published." : "Draft saved.",
    ),
);

export const updateBlog = withAdmin(
  async (_session, id: string, form: BlogForm): Promise<ActionResult> =>
    mutate(
      () =>
        authedSend("PUT", "/api/v{version}/admin/blog/{id}", {
          params: { id },
          body: body("UpdateBlogRequest", { ...form, sections: toSections(form.sections) }),
        }),
      "Post updated.",
    ),
);

export const deleteBlog = withAdmin(
  async (_session, id: string): Promise<ActionResult> =>
    mutate(() => authedSend("DELETE", "/api/v{version}/admin/blog/{id}", { params: { id } }), "Post deleted."),
);

export const setBlogPublished = withAdmin(
  async (_session, id: string, publish: boolean): Promise<ActionResult> =>
    mutate(
      () =>
        authedSend("POST", publish ? "/api/v{version}/admin/blog/{id}/publish" : "/api/v{version}/admin/blog/{id}/unpublish", {
          params: { id },
        }),
      publish ? "Post published." : "Post is a draft again.",
    ),
);
