"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateNameAction } from "@/actions/profile-actions";
import type { ActionResult } from "@/types/action-result";

export default function NameForm({ name }: { name: string }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<ActionResult | null>(null);

  const save = (formData: FormData) => {
    startTransition(async () => {
      const saved = await updateNameAction(String(formData.get("fullName") ?? ""));
      setResult(saved);
      if (saved.success) router.refresh();
    });
  };

  return (
    <form action={save} className="space-y-2">
      <label className="block text-xs font-medium text-(--muted-foreground)">
        <span className="mb-1 block">Full name</span>
        <input
          name="fullName"
          required
          maxLength={100}
          defaultValue={name}
          autoComplete="name"
          className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-(--primary-color) focus:outline-none focus:ring-2 focus:ring-(--secondary-color)"
        />
      </label>
      <button
        type="submit"
        disabled={isPending}
        className="bg-(--primary-color) text-white px-5 py-2 rounded-xl text-sm font-medium hover:opacity-90 disabled:opacity-50 cursor-pointer"
      >
        {isPending ? "Saving…" : "Save name"}
      </button>
      {result && (
        <p role="status" className={`text-sm ${result.success ? "text-emerald-700" : "text-red-600"}`}>
          {result.message}
        </p>
      )}
    </form>
  );
}
