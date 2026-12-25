"use client";

import { useMemo } from "react";
import ReviewTable from "./review-table";
import { useReviewFilters } from "./use-review-filters-provider";
import type { AdminReview } from "@/lib/admin/inbox";

interface Props {
  reviews: AdminReview[];
}

export default function ReviewTableView({ reviews }: Props) {
  const { search, reviewStatus } = useReviewFilters();

  const filteredReviews = useMemo(() => {
    return reviews.filter((r) => {
      const matchesSearch =
        r.productName.toLowerCase().includes(search.toLowerCase()) ||
        r.authorName.toLowerCase().includes(search.toLowerCase());

      const matchesStatus = reviewStatus === "ALL" || r.status === reviewStatus;

      return matchesSearch && matchesStatus;
    });
  }, [reviews, search, reviewStatus]);

  return <ReviewTable reviews={filteredReviews} />;
}
