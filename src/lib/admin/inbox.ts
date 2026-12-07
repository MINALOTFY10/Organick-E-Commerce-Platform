/** Admin reads of what customers send: reviews and contact messages (server side only). */

import type { components } from "@/lib/api/schema";
import { getAllPages } from "./paged";

type Schemas = components["schemas"];

export type AdminReview = Schemas["AdminReviewDto"];
export type ContactMessage = Schemas["ContactMessageDto"];

export function getAdminReviews() {
  return getAllPages<AdminReview>("/api/v{version}/admin/reviews");
}

export function getContactMessages() {
  return getAllPages<ContactMessage>("/api/v{version}/admin/messages");
}
