import { NextRequest, NextResponse } from "next/server";
import { getProducts } from "@/lib/api/catalog";

/**
 * GET /api/products/suggestions?q=banana
 * Returns up to 8 product names that contain the query. Public.
 */
export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q")?.trim() ?? "";

  if (!q || q.length > 50) {
    return NextResponse.json({ suggestions: [] });
  }

  // Suggestions are optional: an unreachable API just means none.
  const products = await getProducts({ search: q, sortBy: "name_asc", pageSize: 8 })
    .then((page) => page.products)
    .catch(() => []);

  return NextResponse.json({ suggestions: [...new Set(products.map((p) => p.name))] });
}
