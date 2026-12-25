import { Changa } from "next/font/google";
import { Shell } from "./_ui/shell";

const changa = Changa({ subsets: ["latin", "arabic"], variable: "--font-shelf" });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell fontClass={changa.variable}>{children}</Shell>;
}
