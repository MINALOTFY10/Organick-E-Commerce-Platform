import { useSearchParams } from "next/navigation";
import { lookQuery, looksFrom } from "./looks";

/** The address of a product. While the owner compares, it keeps the chosen version. */
export function useHref() {
  const query = useSearchParams();
  const looks = lookQuery(looksFrom({ list: query.get("list") ?? undefined, page: query.get("page") ?? undefined }));
  return (slug: string) => `/products/${slug}?${looks}`;
}
