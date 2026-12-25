"use client";

import { useMemo } from "react";
import BlogTable from "./blog-table";
import { useBlogFilters } from "./blog-filters-provider";
import type { AdminBlogSummary } from "@/lib/admin/blog";

interface Props {
  blogs: AdminBlogSummary[];
  onStatusToggle: (blog: AdminBlogSummary) => void;
  onDelete: (blog: AdminBlogSummary) => void;
  isLoading: boolean;
}

export default function BlogTableView({ blogs, onStatusToggle, onDelete, isLoading }: Props) {
  const { search } = useBlogFilters();

  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) =>
      b.title.toLowerCase().includes(search.toLowerCase()) ||
      b.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [blogs, search]);

  return (
    <BlogTable
      blogs={filteredBlogs}
      onStatusToggle={onStatusToggle}
      onDelete={onDelete}
      isLoading={isLoading}
    />
  );
}
