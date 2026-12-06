"use client";

import LoadError from "@/components/ui/load-error";

export default function BlogError({ reset }: { reset: () => void }) {
  return <LoadError what="the blog" onReset={reset} />;
}
