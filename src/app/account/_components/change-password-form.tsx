"use client";

import { useState, useTransition } from "react";
import { Loader2, Lock } from "lucide-react";
import { changePasswordAction } from "@/actions/auth-actions";
import type { ActionResult } from "@/types/action-result";

const INPUT_CLASS =
  "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-(--secondary-color)";

export default function ChangePasswordForm() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [result, setResult] = useState<ActionResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword !== confirmation) {
      setResult({ success: false, message: "New password and confirm password do not match." });
      return;
    }

    startTransition(async () => {
      const outcome = await changePasswordAction(currentPassword, newPassword);
      setResult(outcome);
      if (outcome.success) {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmation("");
      }
    });
  };

  const fields = [
    { id: "current-password", label: "Current password", value: currentPassword, set: setCurrentPassword, autoComplete: "current-password" },
    { id: "new-password", label: "New password", value: newPassword, set: setNewPassword, autoComplete: "new-password" },
    { id: "confirm-password", label: "Confirm new password", value: confirmation, set: setConfirmation, autoComplete: "new-password" },
  ];

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-gray-100 p-4 md:p-6 space-y-4 bg-white">
      <h3 className="flex items-center gap-2 text-base font-semibold text-(--primary-color)">
        <Lock className="w-4 h-4" />
        Change password
      </h3>
      <p className="text-sm text-(--muted-foreground)">
        At least 8 characters with an uppercase letter, a lowercase letter and a number. Other devices are signed out.
      </p>

      {result && (
        <p
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm font-medium ${
            result.success ? "border-green-200 bg-green-50 text-green-700" : "border-red-200 bg-red-50 text-red-700"
          }`}
        >
          {result.message}
        </p>
      )}

      {fields.map((field) => (
        <div key={field.id}>
          <label htmlFor={field.id} className="block text-sm font-medium text-(--primary-color) mb-2">
            {field.label}
          </label>
          <input
            id={field.id}
            type="password"
            required
            autoComplete={field.autoComplete}
            value={field.value}
            onChange={(e) => field.set(e.target.value)}
            className={INPUT_CLASS}
          />
        </div>
      ))}

      <button
        type="submit"
        disabled={isPending}
        className="flex items-center gap-2 rounded-xl bg-(--primary-color) px-6 py-3 text-sm font-semibold text-white disabled:opacity-60 cursor-pointer"
      >
        {isPending && <Loader2 className="w-4 h-4 animate-spin" />}
        Update password
      </button>
    </form>
  );
}
