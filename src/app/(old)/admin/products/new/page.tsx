import ProductForm from "@/app/(old)/admin/products/_components/product-form";
import { getCurrentCategories } from "@/lib/admin/catalog";
import { requireAdmin } from "@/lib/auth-utils";

export default async function NewProductPage() {
  await requireAdmin();

  return (
    <div>
      <ProductForm categories={await getCurrentCategories()} />
    </div>
  );
}
