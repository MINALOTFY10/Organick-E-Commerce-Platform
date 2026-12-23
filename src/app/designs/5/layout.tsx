import { Readex_Pro } from "next/font/google";
import { Shell } from "./_ui/shell";

const readex = Readex_Pro({ subsets: ["latin", "arabic"], variable: "--font-readex" });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell fontClass={readex.variable}>{children}</Shell>;
}
