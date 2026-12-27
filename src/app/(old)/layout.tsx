import type { Metadata } from "next";
import "../globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Organick admin",
  icons: { icon: "/icon.svg" },
  robots: { index: false },
};

/** Only the admin area is left here. It has its own frame, and gets its new look in a later phase. */
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* Browser add-ons write their own attributes on the body before React starts. That is not our error */}
      <body suppressHydrationWarning className="antialiased">{children}</body>
    </html>
  );
}
