import Link from "next/link";
import { AdminProblem, mainAction } from "./_components/admin-problem";

/** For a product, an order or a post that is not there any more. */
export default function AdminNotFound() {
  return (
    <AdminProblem title="Not found" text="It was deleted, or the address is wrong.">
      <Link href="/admin" className={mainAction}>Back to the dashboard</Link>
    </AdminProblem>
  );
}
