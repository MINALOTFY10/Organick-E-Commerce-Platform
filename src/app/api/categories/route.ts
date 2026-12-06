import { connection, NextResponse } from "next/server";
import { getCategories } from "@/lib/api/catalog";

/** Category list for the navigation menus, which load it in the browser. */
export async function GET() {
  await connection();
  // The menus expect a list, so an unreachable API means an empty one.
  const categories = await getCategories().catch(() => []);
  return NextResponse.json(categories);
}
