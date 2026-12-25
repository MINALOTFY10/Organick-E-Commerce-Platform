import BlogPost from "@/app/(old)/blog/_components/blog-post";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/lib/api/blog";
import LoadingPage from "@/components/ui/loading-page";
import type { Metadata } from "next";

interface PostProps {
  params: Promise<{
    blogSlug: string;
  }>;
}

export async function generateMetadata({ params }: PostProps): Promise<Metadata> {
  const { blogSlug } = await params;
  const post = await getBlogPostBySlug(blogSlug);

  if (!post) {
    return { title: "Post Not Found" };
  }
  const images = post.heroImage
    ? [{ url: post.heroImage, alt: post.title }]
    : [];

  return {
    title: post.title,
    description: post.subtitle,
    openGraph: {
      title: post.title,
      description: post.subtitle,
      images,
      type: "article",
      publishedTime: new Date(post.publishDate).toISOString(),
      authors: [post.author],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.subtitle,
      images: post.heroImage ? [post.heroImage] : [],
    },
  };
}

async function PostSection({ params }: PostProps) {
  const { blogSlug } = await params;
  const post = await getBlogPostBySlug(blogSlug);
  if (!post) notFound();

  return <BlogPost post={post} />;
}

export default async function Post({ params }: PostProps) {
  return (
    <Suspense fallback={<LoadingPage />}>
      <PostSection params={params} />
    </Suspense>
  );
}
