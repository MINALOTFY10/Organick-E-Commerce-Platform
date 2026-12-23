/**
 * Data access functions for the Product domain.
 *
 * These functions are purely concerned with reading and writing product data.
 * Auth and business logic live in the action layer.
 */

import { prisma } from "@/lib/prisma";
import { LOW_STOCK_THRESHOLD } from "@/lib/constants/inventory";
import { toCents } from "@/lib/constants/currency";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface ProductWriteInput {
  name: string;
  description: string;
  summary: string;
  price: string | number;
  salePrice?: string | number | null;
  stock: string | number;
  imageUrl?: string | null;
  categoryId: string;
  additionalInfo?: string | null;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function parseNumber(value: string | number, field: string): number {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(num)) throw new Error(`Invalid ${field}`);
  return num;
}

function normalizeOptionalText(value?: string | null): string | null {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
}

export function buildProductData(formData: ProductWriteInput) {
  const name = formData.name?.trim();
  const description = formData.description?.trim();
  const summary = formData.summary?.trim();
  const categoryId = formData.categoryId?.trim();

  if (!name || !description || !summary || !categoryId) {
    throw new Error("Missing required product fields");
  }

  const price = toCents(formData.price);
  const rawSalePrice = formData.salePrice;
  const salePrice =
    rawSalePrice != null && rawSalePrice !== "" && rawSalePrice !== 0
      ? toCents(rawSalePrice)
      : null;
  const stock = Math.trunc(parseNumber(formData.stock, "stock"));

  return {
    name,
    description,
    summary,
    price,
    salePrice,
    stock,
    imageUrl: normalizeOptionalText(formData.imageUrl),
    categoryId,
    additionalInfo: normalizeOptionalText(formData.additionalInfo),
  };
}

// ── Read ──────────────────────────────────────────────────────────────────────

/** All products with their category — used by admin product list. */
export async function findProductsWithCategories() {
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      include: {
        category: true,
        _count: { select: { orderItems: true } },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ select: { id: true, name: true } }),
  ]);
  return { products, categories };
}

/** Inventory stats for admin dashboard — single conditional-aggregation query. */
export async function findInventoryStats() {
  type Row = { total: bigint; in_stock: bigint; low_stock: bigint; out_of_stock: bigint };
  const rows = await prisma.$queryRaw<Row[]>`
    SELECT
      COUNT(*)                                                             AS total,
      COUNT(*) FILTER (WHERE stock > ${LOW_STOCK_THRESHOLD})               AS in_stock,
      COUNT(*) FILTER (WHERE stock > 0 AND stock < ${LOW_STOCK_THRESHOLD}) AS low_stock,
      COUNT(*) FILTER (WHERE stock = 0)                                    AS out_of_stock
    FROM "Product"
  `;
  const row = rows[0];
  return {
    totalProductsCount: Number(row.total),
    inStock:    Number(row.in_stock),
    lowStock:   Number(row.low_stock),
    outOfStock: Number(row.out_of_stock),
  };
}

// ── Write ─────────────────────────────────────────────────────────────────────

export async function createProduct(data: ReturnType<typeof buildProductData>) {
  return prisma.product.create({ data });
}

export async function updateProduct(id: string, data: ReturnType<typeof buildProductData>) {
  return prisma.product.update({ where: { id }, data });
}

export async function deleteProduct(id: string) {
  return prisma.product.delete({ where: { id } });
}

export async function bulkDeleteProducts(ids: string[]) {
  return prisma.product.deleteMany({ where: { id: { in: ids } } });
}
