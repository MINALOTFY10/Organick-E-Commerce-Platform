import { Noto_Kufi_Arabic, Overpass } from "next/font/google";
import { Shell } from "./_ui/shell";

const overpass = Overpass({ subsets: ["latin"], variable: "--font-road" });
const kufi = Noto_Kufi_Arabic({ subsets: ["arabic"], variable: "--font-kufi" });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell fontClass={`${overpass.variable} ${kufi.variable}`}>{children}</Shell>;
}
