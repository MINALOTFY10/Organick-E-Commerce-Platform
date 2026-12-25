import { Suspense } from "react";
import Link from "next/link";
import { MessageSquare, Package, ShoppingBag, Star } from "lucide-react";
import { SkeletonStatCards } from "@/components/ui/skeleton-components";
import { StatsCard } from "@/app/(old)/admin/_components/stats-card";
import { countItems } from "@/lib/admin/paged";

/** What is waiting for the admin. Sales charts come with the dashboard phase. */
async function WaitingSection() {
  const [products, orders, reviews, messages] = await Promise.all([
    countItems("/api/v{version}/admin/products"),
    countItems("/api/v{version}/admin/orders", { status: "Pending" }),
    countItems("/api/v{version}/admin/reviews", { status: "Pending" }),
    countItems("/api/v{version}/admin/messages", { unreadOnly: "true" }),
  ]);

  const cards = [
    { href: "/admin/orders", label: "Orders to confirm", value: orders, icon: ShoppingBag, color: "from-blue-500 to-cyan-500" },
    { href: "/admin/reviews", label: "Reviews to check", value: reviews, icon: Star, color: "from-orange-500 to-amber-500" },
    { href: "/admin/messages", label: "Unread messages", value: messages, icon: MessageSquare, color: "from-purple-500 to-pink-500" },
    { href: "/admin/products", label: "Products", value: products, icon: Package, color: "from-green-500 to-emerald-500" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map(({ href, ...card }) => (
        <Link key={href} href={href}>
          <StatsCard cards={[card]} />
        </Link>
      ))}
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">Overview</h1>
      <Suspense fallback={<SkeletonStatCards count={4} />}>
        <WaitingSection />
      </Suspense>
    </div>
  );
}
