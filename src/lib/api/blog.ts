/** Public blog reads (published posts only). */

import { cache } from "react";
import { apiGet, apiGetOrNull } from "./client";
import { toBlog, toBlogSummary } from "@/mappers/api-blog-mapper";
import type Blog from "@/types/blog";

export async function getBlogPosts(take = 50): Promise<Blog[]> {
  const result = await apiGet("/api/v{version}/blog", { query: { page: 1, pageSize: take } });
  return result.items.map(toBlogSummary);
}

export const getBlogPostBySlug = cache(async (slug: string): Promise<Blog | null> => {
  const dto = await apiGetOrNull("/api/v{version}/blog/{slug}", { params: { slug } });
  return dto ? toBlog(dto) : null;
});
