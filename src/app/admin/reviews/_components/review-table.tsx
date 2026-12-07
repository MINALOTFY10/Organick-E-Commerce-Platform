"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Star, X } from "lucide-react";
import { DataTable, Column } from "@/components/admin/data-table";
import { moderateReview } from "@/actions/review-actions";
import type { AdminReview } from "@/lib/admin/inbox";

interface Props {
  reviews: AdminReview[];
}

export default function ReviewTable({ reviews }: Props) {
  const router = useRouter();
  const [pendingId, setPendingId] = useState<string | null>(null);

  const [error, setError] = useState("");

  const handleModeration = async (reviewId: string, decision: "approve" | "reject") => {
    setPendingId(reviewId);
    const result = await moderateReview(reviewId, decision);
    setError(result.success ? "" : result.message);
    setPendingId(null);
    router.refresh();
  };

  const columns: Column<AdminReview>[] = [
    {
      header: "Product",
      cell: (review) => <p className="text-white font-medium max-w-52 truncate">{review.productName}</p>,
    },
    {
      header: "Customer",
      cell: (review) => <p className="text-white text-sm">{review.authorName}</p>,
    },
    {
      header: "Rating",
      cell: (review) => (
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((value) => (
            <Star
              key={value}
              className={`w-4 h-4 ${value <= Number(review.rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-500"}`}
            />
          ))}
        </div>
      ),
    },
    {
      header: "Status",
      cell: (review) => {
        const statusClass =
          review.status === "Approved"
            ? "bg-emerald-500/20 text-emerald-300"
            : review.status === "Rejected"
              ? "bg-red-500/20 text-red-300"
              : "bg-amber-500/20 text-amber-300";
        return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusClass}`}>{review.status}</span>;
      },
    },
    {
      header: "Review",
      cell: (review) => <p className="text-sm text-gray-300 max-w-md line-clamp-3">{review.comment}</p>,
    },
    {
      header: "Date",
      cell: (review) => (
        <p className="text-xs text-gray-400">
          {new Date(review.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </p>
      ),
    },
    {
      header: "Action",
      cell: (review) => (
        <div className="flex items-center gap-2">
          <button
            disabled={pendingId === review.id}
            onClick={(event) => {
              event.stopPropagation();
              handleModeration(review.id, "approve");
            }}
            className="p-1.5 rounded-md bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30 disabled:opacity-50"
            title="Approve"
          >
            <Check className="w-4 h-4" />
          </button>
          <button
            disabled={pendingId === review.id}
            onClick={(event) => {
              event.stopPropagation();
              handleModeration(review.id, "reject");
            }}
            className="p-1.5 rounded-md bg-red-500/20 text-red-300 hover:bg-red-500/30 disabled:opacity-50"
            title="Reject"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-3">
      {error && <p className="text-sm text-red-400">{error}</p>}
      <DataTable
        data={reviews}
        columns={columns}
        emptyState={<p className="text-gray-400">No reviews found for current filters.</p>}
      />
    </div>
  );
}