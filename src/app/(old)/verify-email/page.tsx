"use client";

import { Suspense, useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Loader2, Leaf, CheckCircle2, MailOpen, RefreshCw } from "lucide-react";
import { confirmEmailAction, resendConfirmationAction } from "@/actions/auth-actions";
import type { ActionResult } from "@/types/action-result";

const BUTTON_CLASS =
  "w-full flex justify-center py-3.5 px-4 text-sm font-bold rounded-xl text-white bg-linear-to-r from-(--primary-color) to-[#387086] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg cursor-pointer";

function Feedback({ result }: { result: ActionResult | null }) {
  if (!result) return null;
  return (
    <p
      role="status"
      className={`rounded-lg border p-4 text-sm font-medium ${
        result.success ? "border-green-100 bg-green-50 text-green-700" : "border-red-100 bg-red-50 text-red-700"
      }`}
    >
      {result.message}
    </p>
  );
}

/** Opened from the link in the email. Confirming takes a click, so that mail
 *  scanners which only open links cannot use up the token. */
function ConfirmLink({ userId, token }: { userId: string; token: string }) {
  const [result, setResult] = useState<ActionResult | null>(null);
  const [isPending, startTransition] = useTransition();

  if (result?.success) {
    return (
      <div className="text-center space-y-4">
        <CheckCircle2 className="w-16 h-16 text-(--secondary-color) mx-auto" />
        <h2 className="text-2xl font-bold text-(--primary-color) font-serif">Email Verified!</h2>
        <p className="text-gray-500 text-sm">Your account is now active.</p>
        <Link href="/login?verified=1" className="inline-block text-sm font-bold text-(--primary-color)">
          Go to Sign In
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-center">
      <MailOpen className="w-12 h-12 text-(--secondary-color) mx-auto" />
      <h2 className="text-3xl font-bold text-(--primary-color) font-serif">Confirm your email</h2>
      <Feedback result={result} />
      <button
        type="button"
        disabled={isPending}
        onClick={() => startTransition(async () => setResult(await confirmEmailAction(userId, token)))}
        className={BUTTON_CLASS}
      >
        {isPending ? <Loader2 className="animate-spin h-5 w-5" /> : "Confirm my email"}
      </button>
      {result && (
        <Link href="/verify-email" className="inline-block text-sm font-semibold text-(--secondary-color)">
          Send me a new link
        </Link>
      )}
    </div>
  );
}

function CheckInbox({ initialEmail }: { initialEmail: string }) {
  const [email, setEmail] = useState(initialEmail);
  const [result, setResult] = useState<ActionResult | null>(null);
  const [isPending, startTransition] = useTransition();

  const resend = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => setResult(await resendConfirmationAction(email)));
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="text-center space-y-2">
        <MailOpen className="w-12 h-12 text-(--secondary-color) mx-auto" />
        <h2 className="text-3xl font-bold text-(--primary-color) font-serif">Check your email</h2>
        <p className="text-sm text-gray-500 leading-relaxed">
          Open the link we sent you to activate your account. No email? Check your spam folder or send a new link.
        </p>
      </div>

      <form className="space-y-4" onSubmit={resend}>
        <Feedback result={result} />
        <input
          type="email"
          required
          aria-label="Email address"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="block w-full px-4 py-3 border border-gray-200 rounded-xl text-gray-900 bg-gray-50/50 focus:outline-none focus:ring-2 focus:ring-(--secondary-color)/20"
        />
        <button type="submit" disabled={isPending} className={BUTTON_CLASS}>
          {isPending ?
            <Loader2 className="animate-spin h-5 w-5" />
          : <span className="flex items-center gap-2">
              <RefreshCw className="h-4 w-4" /> Send a new link
            </span>
          }
        </button>
      </form>

      <div className="text-center text-xs text-gray-400">
        <Link href="/login" className="text-(--primary-color) font-medium hover:underline">
          Back to sign in
        </Link>
      </div>
    </motion.div>
  );
}

function VerifyEmailForm() {
  const searchParams = useSearchParams();
  const userId = searchParams.get("userId");
  const token = searchParams.get("token");

  return userId && token ?
      <ConfirmLink userId={userId} token={token} />
    : <CheckInbox initialEmail={searchParams.get("email") ?? ""} />;
}

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen flex w-full bg-[#F9F8F4]">
      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 relative bg-(--primary-color) items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 z-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=2070&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative z-10 w-96 h-96 rounded-full border border-(--secondary-color)/30 bg-(--primary-color)/20 backdrop-blur-sm flex items-center justify-center"
        >
          <div className="text-center p-8">
            <Leaf className="w-16 h-16 text-(--secondary-color) mx-auto mb-4" />
            <h1 className="text-4xl font-serif text-white mb-2">Almost There</h1>
            <p className="text-white/70 text-lg">Verify your email to activate your account.</p>
          </div>
        </motion.div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-md w-full bg-white p-10 rounded-3xl shadow-xl border border-gray-100"
        >
          <Suspense
            fallback={
              <div className="h-64 flex items-center justify-center">
                <Loader2 className="animate-spin h-8 w-8 text-(--secondary-color)" />
              </div>
            }
          >
            <VerifyEmailForm />
          </Suspense>
        </motion.div>

        {/* Mobile footer */}
        <div className="absolute bottom-6 text-center lg:hidden">
          <p className="text-xs text-gray-400">&copy; {new Date().getFullYear()} Organick Foods</p>
        </div>
      </div>
    </div>
  );
}
