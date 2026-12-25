import Link from "next/link";
import CheckoutForm from "@/app/(old)/checkout/_components/checkout-form";
import { getAddresses } from "@/lib/account/account";
import { requireAuth } from "@/lib/auth-utils";
import { getCart } from "@/lib/cart/cart";

export const metadata = {
  title: "Checkout | Organic Store",
};

export default async function CheckoutPage() {
  await requireAuth();
  const [cart, addresses] = await Promise.all([getCart(), getAddresses()]);

  if (cart.items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <h1 className="text-3xl font-bold text-[#274c5b]">Your cart is empty</h1>
        <p className="text-gray-500">Add some products before checking out.</p>
        <Link
          href="/products"
          className="bg-[#7EB693] text-white px-6 py-3 rounded-full font-bold hover:bg-[#6da582] transition"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return <CheckoutForm cart={cart} addresses={addresses} />;
}
