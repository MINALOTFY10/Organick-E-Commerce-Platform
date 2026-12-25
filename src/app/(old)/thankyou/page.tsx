import { redirect } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import OrderLines from "@/app/(old)/account/orders/_components/order-lines";
import { getMyOrder } from "@/lib/account/account";
import { requireAuth } from "@/lib/auth-utils";

export const metadata = {
  title: "Thank You | Organic Store",
  description: "Order confirmation page for Organic Store",
};

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  await requireAuth();
  const { order: orderId } = await searchParams;
  const order = orderId ? await getMyOrder(orderId) : null;
  if (!order) redirect("/account/orders");

  return (
    <div className="min-h-screen bg-gray-50 py-16 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-6">
            <CheckCircle2 className="text-[#7EB693] w-12 h-12" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#274c5b] mb-4">Order Confirmed!</h1>
          <p className="text-gray-500 max-w-md mx-auto">
            Your order <span className="font-bold text-[#274c5b]">{order.orderNumber}</span> has been placed. Pay in cash
            when it arrives.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
          <h2 className="text-2xl font-bold text-[#274c5b] mb-4">Order Summary</h2>
          <OrderLines order={order} />
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
          <Link
            href="/products"
            className="flex items-center justify-center gap-2 bg-white border-2 border-[#274c5b] text-[#274c5b] px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition"
          >
            <ShoppingBag size={20} /> Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
