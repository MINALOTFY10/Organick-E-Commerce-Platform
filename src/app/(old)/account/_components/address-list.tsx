"use client";

import { useState, useTransition } from "react";
import {
  addAddressAction,
  updateAddressAction,
  deleteAddressAction,
  setDefaultAddressAction,
} from "@/actions/address-actions";
import AddressFields from "@/components/address/address-fields";
import type { Address } from "@/lib/account/account";
import type { ActionResult } from "@/types/action-result";
import { Plus, Pencil, Trash2, MapPin, X, Loader2, Save } from "lucide-react";

export default function AddressList({ addresses }: { addresses: Address[] }) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState<{ text: string; success: boolean } | null>(null);
  const [isPending, startTransition] = useTransition();

  // The server action revalidates the page, so the new list arrives as props.
  const run = (action: () => Promise<ActionResult>, done?: () => void) => {
    setMessage(null);
    startTransition(async () => {
      const result = await action();
      setMessage({ text: result.message, success: result.success });
      if (result.success) done?.();
    });
  };

  const handleDelete = (addressId: string) => {
    if (!confirm("Are you sure you want to delete this address?")) return;
    run(() => deleteAddressAction(addressId));
  };

  return (
    <div className="space-y-4">
      {/* Feedback */}
      {message && (
        <div
          className={`rounded-xl px-4 py-3 text-sm font-medium ${
            message.success
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Existing addresses */}
      {addresses.length === 0 && !showForm && (
        <div className="rounded-2xl bg-white p-8 shadow-sm border border-gray-100 text-center">
          <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-(--muted-foreground) text-sm">No addresses saved yet.</p>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        {addresses.map((address) => (
          <div
            key={address.id}
            className="rounded-2xl bg-white p-5 shadow-sm border border-gray-100 relative group"
          >
            {editingId === address.id ? (
              <AddressForm
                defaultValues={address}
                onSubmit={(fd) => run(() => updateAddressAction(address.id, fd), () => setEditingId(null))}
                onCancel={() => setEditingId(null)}
                isPending={isPending}
                submitLabel="Update"
              />
            ) : (
              <>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-(--secondary-color) mt-1 shrink-0" />
                  <div className="text-sm text-(--primary-color) leading-relaxed">
                    <p className="font-medium">{address.fullName}</p>
                    <p>{address.line1}{address.line2 ? `, ${address.line2}` : ""}</p>
                    <p>{address.city}, {address.governorate} {address.postalCode}</p>
                    <p className="text-(--muted-foreground)">{address.phone}</p>
                    {address.isDefault ?
                      <span className="mt-2 inline-block rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">Default</span>
                    : <button
                        type="button"
                        onClick={() => run(() => setDefaultAddressAction(address.id))}
                        disabled={isPending}
                        className="mt-2 text-xs font-medium text-(--secondary-color) hover:underline cursor-pointer"
                      >
                        Make default
                      </button>
                    }
                  </div>
                </div>
                <div className="absolute top-4 right-4 flex gap-1">
                  <button
                    onClick={() => setEditingId(address.id)}
                    className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-(--primary-color) transition-colors cursor-pointer"
                    title="Edit address"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(address.id)}
                    disabled={isPending}
                    className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600 transition-colors cursor-pointer disabled:opacity-50"
                    title="Delete address"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Add form */}
      {showForm && (
        <div className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
          <h3 className="text-sm font-semibold text-(--primary-color) mb-4">New Address</h3>
          <AddressForm
            onSubmit={(fd) => run(() => addAddressAction(fd), () => setShowForm(false))}
            onCancel={() => setShowForm(false)}
            isPending={isPending}
            submitLabel="Add Address"
          />
        </div>
      )}

      {/* Add button */}
      {!showForm && (
        <button
          onClick={() => { setShowForm(true); setEditingId(null); }}
          className="flex items-center gap-2 text-sm font-medium text-(--secondary-color) hover:text-(--primary-color) transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add New Address
        </button>
      )}
    </div>
  );
}

// ── Reusable Address Form ──────────────────────────────────────────────────────

interface AddressFormProps {
  defaultValues?: Address;
  onSubmit: (formData: FormData) => void;
  onCancel: () => void;
  isPending: boolean;
  submitLabel: string;
}

function AddressForm({ defaultValues, onSubmit, onCancel, isPending, submitLabel }: AddressFormProps) {
  return (
    <form
      action={onSubmit}
      className="space-y-4"
    >
      <AddressFields values={defaultValues} />

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 bg-(--primary-color) text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
        >
          {isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
          {submitLabel}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium text-gray-500 hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          Cancel
        </button>
      </div>
    </form>
  );
}
