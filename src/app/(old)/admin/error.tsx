"use client";

import Link from "next/link";
import { useEffect, useTransition } from "react";
import { AdminProblem, mainAction } from "./_components/admin-problem";

/** An admin page broke while it was made. Most often the API did not answer. */
export default function AdminError({ error, retry }: { error: unknown; retry: () => void }) {
  const [trying, start] = useTransition();
  useEffect(() => console.error(error), [error]);
  return (
    <AdminProblem title="This page did not load" text="The server did not answer, or it answered with an error.">
      <button type="button" className={mainAction} disabled={trying} onClick={() => start(retry)}>{trying ? "Trying" : "Try again"}</button>
      <Link href="/admin" className="text-slate-300 underline underline-offset-4 hover:text-white">Back to the dashboard</Link>
    </AdminProblem>
  );
}
