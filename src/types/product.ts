export interface Product {
    id: string;
    slug: string;
    name: string;
    summary: string;
    description: string;
    additionalInfo?: string | null;
    /** Piastres (1/100 EGP). */
    price: number;
    /** Piastres. Set only when the product is discounted. */
    salePrice?: number | null;
    stock: number;
    defaultVariantId: string | null;
    imageUrl?: string | null;
    categoryName: string;
    createdAt?: Date;
}
