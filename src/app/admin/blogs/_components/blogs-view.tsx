"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteBlog, setBlogPublished } from "@/actions/blog-actions";
import type { AdminBlogSummary } from "@/lib/admin/blog";
import { FileText, PenLine, TrendingUp, Plus } from "lucide-react";
import { StatsCard } from "@/app/admin/_components/stats-card";
import AdminPageHeader from "@/app/admin/_components/admin-page-header";
import BlogTableView from "./blog-table-view";
import BlogFiltersView from "./blog-filters-view";
import BlogDeleteModal from "./blog-delete-modal";

interface Props {
  blogs: AdminBlogSummary[];
}

export default function BlogsView({ blogs }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleting, setDeleting] = useState<AdminBlogSummary | null>(null);
  const [error, setError] = useState("");
  const [statusError, setStatusError] = useState("");

  const publishedCount = blogs.filter((b) => b.status === "Published").length;

  const cards = [
    { label: "Total Blogs", value: blogs.length, icon: FileText, color: "from-green-500 to-emerald-500" },
    { label: "Published", value: publishedCount, icon: TrendingUp, color: "from-blue-500 to-cyan-500" },
    { label: "Drafts", value: blogs.length - publishedCount, icon: PenLine, color: "from-orange-500 to-amber-500" },
  ];

  const handleStatusToggle = async (blog: AdminBlogSummary) => {
    setIsSubmitting(true);
    const result = await setBlogPublished(blog.id, blog.status !== "Published");
    setStatusError(result.success ? "" : result.message);
    if (result.success) startTransition(() => router.refresh());
    setIsSubmitting(false);
  };

  const handleDelete = async () => {
    if (!deleting) return;
    setIsSubmitting(true);
    const result = await deleteBlog(deleting.id);
    if (!result.success) {
      setError(result.message);
    } else {
      setDeleting(null);
      startTransition(() => router.refresh());
    }
    setIsSubmitting(false);
  };

  return (
    <>
      <AdminPageHeader
        title="Blog Management"
        subtitle="Create and manage blog posts."
        breadcrumb="Home › Blogs"
        actionLabel="Create Blog"
        actionIcon={<Plus className="w-4 h-4" />}
        actionLink="/admin/blogs/new"
      />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-6">
        <StatsCard cards={cards} />
      </div>

      <BlogFiltersView />
      {statusError && <p className="text-sm text-red-400">{statusError}</p>}
      <BlogTableView
        blogs={blogs}
        onStatusToggle={handleStatusToggle}
        onDelete={setDeleting}
        isLoading={isSubmitting || isPending}
      />

      {deleting && (
        <BlogDeleteModal
          blog={deleting}
          loading={isSubmitting || isPending}
          error={error}
          onClose={() => setDeleting(null)}
          onConfirm={handleDelete}
        />
      )}
    </>
  );
}