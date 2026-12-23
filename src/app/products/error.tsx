"use client";

import LoadError from "@/components/ui/load-error";

export default function ProductsError({ reset }: { reset: () => void }) {
  return <LoadError what="our products" onReset={reset} />;
}
