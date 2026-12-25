import { notFound } from "next/navigation";

/** Next.js keeps a title that not-found.tsx gives only at the top of the app, so this page gives it too. */
export { generateMetadata } from "../not-found";

/** Every address that no other page has. It shows not-found.tsx in the language of the visitor. */
export default function UnknownPage() {
  notFound();
}
