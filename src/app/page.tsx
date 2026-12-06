import { Suspense } from "react";
import { connection } from "next/server";
import { getCategories, getProductsByCategoryNames } from "@/lib/api/catalog";
import { getBlogPosts } from "@/lib/api/blog";

import ProductSectionSkeleton from "./products/_components/product-section-skeleton";
import BannerView from "@/components/home/banner-view";
import CategoriesView from "@/components/home/categories-view";
import OfferBannerView from "@/components/home/offer-banner-view";
import TestimonialCounterView from "@/components/home/testimonial-counter-view";
import OurMissionView from "@/components/home/our-mission-view";
import OfferView from "@/components/home/offer-view";
import BlogsView from "@/components/home/blogs-view";
import NewsletterSection from "@/components/home/news-letter-section";
import LoadError from "@/components/ui/load-error";
import SlowServerNotice from "@/components/ui/slow-server-notice";

// Each section loads on its own: if the API is unreachable, the rest of the
// home page still renders. `connection()` keeps the API out of `next build`.

async function CategoriesSection() {
  await connection();
  const categories = await getCategories().catch(() => null);
  return categories ? <CategoriesView categories={categories} /> : <LoadError what="the categories" />;
}

async function OfferSection() {
  await connection();
  const products = await getProductsByCategoryNames(["Dairy", "Meat"], 3).catch(() => null);
  return products ? <OfferView products={products} /> : <LoadError what="today's offers" />;
}

async function BlogsSection() {
  await connection();
  const posts = await getBlogPosts(2).catch(() => null);
  return posts ? <BlogsView blogs={posts} /> : <LoadError what="the latest articles" />;
}

export default function Home() {
  return (
    <div>
      <BannerView />
      <OfferBannerView />
      <Suspense
        fallback={
          <>
            <SlowServerNotice />
            <ProductSectionSkeleton />
          </>
        }
      >
        <CategoriesSection />
      </Suspense>
      {/* <AboutView /> */}
      <Suspense fallback={<ProductSectionSkeleton />}>
        <BlogsSection />
      </Suspense>
      <Suspense fallback={<ProductSectionSkeleton />}>
        <OfferSection />
      </Suspense>
      <OurMissionView />
      <TestimonialCounterView />
      <NewsletterSection />
    </div>
  );
}
