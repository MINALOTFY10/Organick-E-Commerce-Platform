import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getProductBySlug,
  getProductReviews,
  getRelatedProducts,
  getReviewSummary,
} from "@/lib/api/catalog";
import { getMyReview } from "@/lib/account/account";
import { getServerSession } from "@/lib/auth-utils";
import { toMyReview } from "@/mappers/api-product-mapper";
import LoadingPage from "@/components/ui/loading-page";
import ProductDetailsView from "@/app/(old)/products/_components/product-details-view";

interface PageProps {
  params: Promise<{ productSlug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { productSlug } = await params;
  const product = await getProductBySlug(productSlug);

  if (!product) {
    return { title: "Product Not Found" };
  }

  const images = product.imageUrl
    ? [{ url: product.imageUrl, alt: product.name }]
    : [];

  return {
    title: product.name,
    description: product.summary,
    openGraph: {
      title: product.name,
      description: product.summary,
      images,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: product.summary,
      images: product.imageUrl ? [product.imageUrl] : [],
    },
  };
}

async function ProductDetailsSection({ productSlug }: { productSlug: string }) {
  const product = await getProductBySlug(productSlug);
  if (!product) notFound();

  const session = await getServerSession();
  const [relatedProducts, reviews, reviewSummary, myReview] = await Promise.all([
    getRelatedProducts(product),
    getProductReviews(product.id),
    getReviewSummary(product.id),
    session ? getMyReview(product.id) : null,
  ]);

  return (
    <ProductDetailsView
      product={product}
      relatedProducts={relatedProducts}
      reviews={reviews}
      reviewSummary={reviewSummary}
      currentUserReview={myReview ? toMyReview(myReview, session!.user.name) : null}
      isAuthenticated={session !== null}
    />
  );
}

export default async function ProductDetailsPage({ params }: PageProps) {
  const { productSlug } = await params;

  return (
    <Suspense fallback={<LoadingPage />}>
      <ProductDetailsSection productSlug={productSlug} />
    </Suspense>
  );
}
