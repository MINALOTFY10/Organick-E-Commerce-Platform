/** Admin reads of blog posts (server side only). */

import { notFound } from "next/navigation";
import { ApiError } from "@/lib/api/client";
import type { components } from "@/lib/api/schema";
import { authedSend } from "@/lib/session/authed-send";
import { getAllPages } from "./paged";

type Schemas = components["schemas"];

export type AdminBlogSummary = Schemas["AdminBlogListItemDto"];

export function getAdminBlogs() {
  return getAllPages<AdminBlogSummary>("/api/v{version}/admin/blog");
}

export async function getAdminBlog(id: string) {
  try {
    return await authedSend<Schemas["AdminBlogDto"]>("GET", "/api/v{version}/admin/blog/{id}", { params: { id } });
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    throw error;
  }
}
