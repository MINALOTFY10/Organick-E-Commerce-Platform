/** What the admin pages show. Money is in integer piastres, like the rest of the UI. */

export interface AdminProduct {
  id: string;
  name: string;
  slug: string;
  sku: string;
  imageUrl: string | null;
  categoryId: string;
  categoryName: string;
  price: number;
  salePrice: number | null;
  stock: number;
  isActive: boolean;
}

export interface AdminProductDetail extends AdminProduct {
  summary: string;
  description: string;
  imageAltText: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  productCount: number;
}
