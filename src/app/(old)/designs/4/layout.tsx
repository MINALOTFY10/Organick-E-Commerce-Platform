import { Rakkas, Tajawal } from "next/font/google";
import { Shell } from "./_ui/shell";

const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-lettering" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700", "800"], variable: "--font-text" });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell fontClass={`${rakkas.variable} ${tajawal.variable}`}>{children}</Shell>;
}
