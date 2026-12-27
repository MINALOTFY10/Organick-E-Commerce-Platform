import type Blog from "@/types/blog";

/** The post that is a little older. After the last one comes the newest again. */
export function nextAfter(posts: Blog[], slug: string): Blog | undefined {
  const next = posts[posts.findIndex((post) => post.slug === slug) + 1] ?? posts[0];
  return next?.slug === slug ? undefined : next;
}
