"use client";

import { startTransition } from "react";
import { useRouter } from "next/navigation";

/** Shown when the API cannot be reached. Retrying re-runs the server components. */
export default function LoadError({ what, onReset }: { what: string; onReset?: () => void }) {
  const router = useRouter();

  const retry = () =>
    startTransition(() => {
      router.refresh();
      onReset?.();
    });

  return (
    <div role="alert" className="flex flex-col items-center gap-4 px-4 py-16 text-center">
      <p className="text-gray-600">We couldn&apos;t load {what}. Please try again in a moment.</p>
      <button
        type="button"
        onClick={retry}
        className="cursor-pointer rounded-xl bg-(--primary-color) px-6 py-2.5 text-sm font-semibold text-white"
      >
        Try again
      </button>
    </div>
  );
}
