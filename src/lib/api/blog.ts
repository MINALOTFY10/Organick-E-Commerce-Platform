/** Public blog reads (published posts only), the newest first. */

import { cache } from "react";
import { toBlog, toBlogSummary } from "@/mappers/api-blog-mapper";
import type Blog from "@/types/blog";
import { apiGet, apiGetOrNull } from "./client";
import { inTime } from "./in-time";

/** The most that the API gives in one answer. */
const ALL = 50;

/** The API sleeps. That is not the same as "there is no post". */
export const SILENT = "silent";

export async function getBlogPosts(): Promise<Blog[]> {
  const { items } = await apiGet("/api/v{version}/blog", { query: { page: 1, pageSize: ALL } });
  return items.map(toBlogSummary);
}

async function readPost(slug: string): Promise<Blog | null> {
  const dto = await apiGetOrNull("/api/v{version}/blog/{slug}", { params: { slug } });
  return dto && toBlog(dto);
}

/** Never keeps a visitor waiting. */
export const findPosts = () => inTime<Blog[] | typeof SILENT>(getBlogPosts(), SILENT);

/** The same for one post, with its text. Null: there is none with this address. */
export const findPost = cache((slug: string) => inTime<Blog | null | typeof SILENT>(readPost(slug), SILENT));
