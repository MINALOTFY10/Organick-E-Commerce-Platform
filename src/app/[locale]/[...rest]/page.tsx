import { notFound } from "next/navigation";

/** Every address that no other page has. It shows not-found.tsx in the language of the visitor. */
export default function UnknownPage() {
  notFound();
}
