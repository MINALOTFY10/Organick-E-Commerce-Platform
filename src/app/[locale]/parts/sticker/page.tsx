import type { Metadata } from "next";
import { Showcase } from "../_page/showcase";
import { look } from "./look";

export const metadata: Metadata = { title: "Parts", robots: { index: false, follow: false } };

export default function Page() {
  return <Showcase id="sticker" look={look} />;
}
