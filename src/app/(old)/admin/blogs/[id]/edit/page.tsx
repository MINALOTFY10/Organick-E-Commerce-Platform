import BlogForm from "@/app/(old)/admin/blogs/_components/blog-form";
import { getAdminBlog } from "@/lib/admin/blog";
import { requireAdmin } from "@/lib/auth-utils";

export default async function EditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { blog } = await getAdminBlog((await params).id);

  return (
    <div>
      <BlogForm blog={blog} />
    </div>
  );
}
