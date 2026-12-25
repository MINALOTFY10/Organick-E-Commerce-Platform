import ProductForm from "@/app/(old)/admin/products/_components/product-form";
import { getAdminProduct, getCurrentCategories } from "@/lib/admin/catalog";
import { requireAdmin } from "@/lib/auth-utils";

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();

  const [product, categories] = await Promise.all([getAdminProduct((await params).id), getCurrentCategories()]);

  return <ProductForm product={product} categories={categories} />;
}
