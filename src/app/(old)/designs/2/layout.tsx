import { Alexandria } from "next/font/google";
import { Shell } from "./_ui/shell";

const alexandria = Alexandria({ subsets: ["latin", "arabic"], variable: "--font-day" });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell fontClass={alexandria.variable}>{children}</Shell>;
}
