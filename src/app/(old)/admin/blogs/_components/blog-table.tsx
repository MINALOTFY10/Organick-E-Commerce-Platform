import { Edit3, Trash2, FileText } from "lucide-react";
import { Column, DataTable } from "@/components/admin/data-table";
import Link from "next/link";
import type { AdminBlogSummary } from "@/lib/admin/blog";

interface Props {
  blogs: AdminBlogSummary[];
  onStatusToggle: (blog: AdminBlogSummary) => void;
  onDelete: (blog: AdminBlogSummary) => void;
  isLoading: boolean;
}

export default function BlogTable({ blogs, onStatusToggle, onDelete, isLoading }: Props) {
  const columns: Column<AdminBlogSummary>[] = [
    {
      header: "Title",
      cell: (blog) => (
        <div>
          <p className="text-white font-medium">{blog.title}</p>
          <p className="text-gray-400 text-sm mt-1">{blog.slug}</p>
        </div>
      ),
    },
    {
      header: "Author",
      cell: (blog) => <span className="text-gray-400">{blog.author}</span>,
    },
    {
      header: "Status",
      cell: (blog) => (
        <button
          onClick={() => onStatusToggle(blog)}
          disabled={isLoading}
          title={blog.status === "Published" ? "Move back to drafts" : "Publish"}
          className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer ${
            blog.status === "Published" ? "bg-[#00ff7f]/20 text-[#00ff7f]" : "bg-yellow-500/20 text-yellow-400"
          }`}
        >
          {blog.status}
        </button>
      ),
    },
    {
      header: "Published",
      cell: (blog) => (
        <span className="text-gray-400">
          {blog.status === "Published" ? new Date(blog.publishedAt).toLocaleDateString("en-GB") : "—"}
        </span>
      ),
    },
    {
      header: "Actions",
      cell: (blog) => (
        <div className="flex gap-4">
          <Link href={`/admin/blogs/${blog.id}/edit`} aria-label={`Edit ${blog.title}`}>
            <Edit3 className="w-5 h-5 text-gray-400 hover:text-white transition-colors" />
          </Link>
          <button onClick={() => onDelete(blog)} disabled={isLoading} aria-label={`Delete ${blog.title}`}>
            <Trash2 className="w-5 h-5 text-red-500 hover:text-red-400 transition-colors" />
          </button>
        </div>
      ),
    },
  ];

  const EmptyState = (
    <>
      <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400 font-medium">No blogs found</p>
      <p className="text-gray-500 text-sm mt-1">Create your first blog post to get started</p>
    </>
  );

  return <DataTable data={blogs} columns={columns} emptyState={EmptyState} />;
}
