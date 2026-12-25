"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import Link from "next/link";
import { placeOrder, type CheckoutState } from "@/actions/checkout-actions";
import AddressFields from "@/components/address/address-fields";
import type { Address } from "@/lib/account/account";
import type { CartView } from "@/mappers/api-cart-mapper";
import { Loader2, MapPin, Truck, Banknote, Check } from "lucide-react";
import { formatCents } from "@/lib/constants/currency";

const initialState: CheckoutState = { message: "" };

function SubmitButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending || disabled}
      className="w-full mt-6 bg-(--primary-color) text-white py-4 rounded-xl font-bold text-lg hover:bg-(--primary-color)/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-lg cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary-color)"
    >
      {pending ?
        <>
          <Loader2 className="animate-spin" /> Placing your order...
        </>
      : <>
          <Banknote size={20} /> Place order (cash on delivery)
        </>
      }
    </button>
  );
}

export default function CheckoutForm({ cart, addresses }: { cart: CartView; addresses: Address[] }) {
  const [state, action] = useActionState(placeOrder, initialState);
  const preferred = addresses.find((a) => a.isDefault) ?? addresses[0];
  // "" means "a new address".
  const [chosen, setChosen] = useState<string | null>(null);
  const addressId = chosen ?? state.addressId ?? preferred?.id ?? "";
  const hasUnavailable = cart.items.some((item) => !item.isAvailable);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold text-[#274c5b] mb-2 text-center">Checkout</h1>
        <p className="text-center text-gray-500 mb-10">Complete your order to receive your organic goods.</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT COLUMN: Shipping Form (Span 7) */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4">
                <div className="bg-[#eff6f1] p-2 rounded-full text-[#274c5b]">
                  <MapPin size={24} />
                </div>
                <h2 className="text-2xl font-bold text-[#274c5b]">Shipping Details</h2>
              </div>

              <form action={action} className="space-y-5">
                <input type="hidden" name="addressId" value={addressId} />

                {addresses.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[...addresses, null].map((address) => {
                      const id = address?.id ?? "";
                      const isSelected = id === addressId;
                      return (
                        <button
                          key={id}
                          type="button"
                          aria-pressed={isSelected}
                          onClick={() => setChosen(id)}
                          className={`text-left p-4 rounded-xl border-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--secondary-color) ${
                            isSelected ?
                              "border-(--secondary-color) bg-(--secondary-color)/5"
                            : "border-gray-200 bg-gray-50 hover:border-(--secondary-color)/50"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            {address ?
                              <div className="min-w-0">
                                <p className="text-sm font-semibold text-[#274c5b] truncate">{address.line1}</p>
                                <p className="text-xs text-gray-500 mt-0.5 truncate">
                                  {address.city}, {address.governorate}
                                </p>
                                <p className="text-xs text-gray-400">{address.fullName}</p>
                              </div>
                            : <p className="text-sm font-semibold text-[#274c5b]">Use a new address</p>}
                            {isSelected && <Check size={16} className="text-(--secondary-color) shrink-0 mt-0.5" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {addressId === "" && <AddressFields />}

                <label className="block text-xs font-medium text-(--primary-color)">
                  <span className="mb-1 block">Note for the delivery (optional)</span>
                  <textarea
                    name="customerNote"
                    maxLength={500}
                    rows={2}
                    className="w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-(--secondary-color)"
                  />
                </label>

                {state.message && (
                  <div role="alert" className="p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm font-medium">
                    {state.message}
                  </div>
                )}

                {hasUnavailable && (
                  <p className="text-sm font-medium text-red-600">
                    Some items are not available. Open your cart, change them, then reload this page. Or go back to{" "}
                    <Link href="/products" className="underline">the shop</Link>.
                  </p>
                )}

                <SubmitButton disabled={hasUnavailable} />
              </form>
            </div>
          </div>

          {/* RIGHT COLUMN: Order Summary (Span 5) */}
          <div className="lg:col-span-5">
            <div className="bg-[#F9F8F8] p-8 rounded-3xl sticky top-8 border border-gray-100">
              <h2 className="text-2xl font-bold text-[#274c5b] mb-6 flex items-center gap-2">
                Order Summary
                <span className="text-sm font-normal text-gray-500 bg-white px-2 py-1 rounded-full border border-gray-200">
                  {cart.items.length} items
                </span>
              </h2>

              {/* Items List */}
              <div className="space-y-4 mb-8 max-h-100 overflow-y-auto custom-scrollbar pr-2">
                {cart.items.map((item) => (
                  <div
                    key={item.variantId}
                    className="flex gap-4 items-center bg-white p-3 rounded-xl border border-gray-100 shadow-sm"
                  >
                    <div className="h-16 w-16 bg-[#F9F8F8] rounded-lg p-2 shrink-0">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="h-full w-full object-contain mix-blend-multiply"
                        />
                      ) : (
                        <div className="h-full w-full bg-gray-200 rounded flex items-center justify-center text-xs text-gray-400">
                          No Img
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-[#274c5b] truncate">
                        {item.name}
                      </h4>
                      <p className="text-sm text-gray-500 font-medium">
                        Qty: {item.quantity} × {formatCents(item.unitPrice)}
                      </p>
                      {!item.isAvailable && (
                        <p className="text-xs font-semibold text-red-600">Not available in this quantity</p>
                      )}
                    </div>
                    <p className="font-bold text-[#274c5b] text-lg">
                      {formatCents(item.unitPrice * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 pt-6 border-t-2 border-dashed border-gray-200">
                <div className="flex justify-between text-gray-600 font-medium">
                  <span>Subtotal</span>
                  <span>{formatCents(cart.subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600 font-medium">
                  <span className="flex items-center gap-1">
                    <Truck size={16} /> Shipping
                  </span>
                  <span>{formatCents(cart.shipping)}</span>
                </div>
                
                <div className="h-px bg-gray-200 my-2" />
                
                <div className="flex justify-between text-[#274c5b] font-extrabold text-2xl items-end">
                  <span>Total</span>
                  <span>{formatCents(cart.total)}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}