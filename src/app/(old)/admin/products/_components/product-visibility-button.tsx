"use client";

import { useState, useTransition } from "react";
import { Eye, EyeOff } from "lucide-react";
import { setProductActive } from "@/actions/product-actions";

export function ProductVisibilityButton({ productId, isActive }: { productId: string; isActive: boolean }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const Icon = isActive ? EyeOff : Eye;

  const toggle = () =>
    startTransition(async () => {
      const result = await setProductActive(productId, !isActive);
      setError(result.success ? "" : result.message);
    });

  return (
    <div className="flex items-center gap-3">
      {error && <span className="text-sm text-red-400">{error}</span>}
      <button
        onClick={toggle}
        disabled={pending}
        className="flex items-center gap-2 border border-[#2a4d42] text-gray-200 px-4 py-3 rounded-xl hover:bg-[#1a3d32] font-medium disabled:opacity-50 cursor-pointer"
      >
        <Icon className="w-5 h-5" />
        {isActive ? "Hide from shop" : "Show in shop"}
      </button>
    </div>
  );
}
