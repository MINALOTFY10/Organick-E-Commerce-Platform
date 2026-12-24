import { Rakkas, Tajawal } from "next/font/google";
import { OrderProvider } from "../home/_parts/order-provider";
import { Lab, type Version } from "./lab";

/* THROWAWAY: three test versions of the footer, to choose one. */
const rakkas = Rakkas({ subsets: ["latin", "arabic"], weight: "400", variable: "--font-rakkas" });
const tajawal = Tajawal({ subsets: ["latin", "arabic"], weight: ["500", "700", "800"], variable: "--font-tajawal" });

export const LabPage = ({ version, children }: { version: Version; children: React.ReactNode }) => (
  <OrderProvider><Lab version={version} fontClass={`${rakkas.variable} ${tajawal.variable}`}>{children}</Lab></OrderProvider>
);
