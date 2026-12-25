import { Edit3, Package, Trash2 } from "lucide-react";
import type { AdminCategory } from "@/types/admin";
import { Column, DataTable } from "@/components/admin/data-table";

interface Props {
  categories: AdminCategory[];
  onEdit: (c: AdminCategory) => void;
  onDelete: (c: AdminCategory) => void;
}

export default function CategoryTable({ categories, onEdit, onDelete }: Props) {
  const columns: Column<AdminCategory>[] = [
    {
      header: "Category",
      cell: (category) => <span className="text-white">{category.name}</span>,
    },
    {
      header: "Description",
      cell: (category) => <span className="text-gray-400">{category.description || "—"}</span>,
    },
    {
      header: "Products",
      cell: (category) => <span className="text-[#00ff7f]">{category.productCount}</span>,
    },
    {
      header: "Link name",
      cell: (category) => <span className="font-mono text-sm text-gray-400">{category.slug}</span>,
    },
    {
      header: "Actions",
      cell: (category) => (
        <div className="flex gap-4">
          <button aria-label={`Edit ${category.name}`} onClick={() => onEdit(category)}>
            <Edit3 className="w-5 h-5 text-gray-400" />
          </button>
          <button aria-label={`Delete ${category.name}`} onClick={() => onDelete(category)}>
            <Trash2 className="w-5 h-5 text-red-500" />
          </button>
        </div>
      ),
    },
  ];

  const EmptyState = (
    <>
      <Package className="w-12 h-12 text-gray-600 mx-auto mb-4" />
      <p className="text-gray-400 font-medium">No categories found</p>
      <p className="text-gray-500 text-sm mt-1">Try adjusting your filters or add a new category</p>
    </>
  );

  return <DataTable data={categories} columns={columns} emptyState={EmptyState} />;
}
