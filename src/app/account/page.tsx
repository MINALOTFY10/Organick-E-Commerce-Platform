import { requireAuth } from "@/lib/auth-utils";
import ChangePasswordForm from "./_components/change-password-form";

export default async function AccountProfilePage() {
  const { user } = await requireAuth();

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-100 bg-(--primary-color)/5 p-4 md:p-5">
        <h2 className="text-2xl font-bold text-(--primary-color)">Profile & Security</h2>
        <p className="text-sm text-(--muted-foreground) mt-1">Your account details and password.</p>
      </div>

      <dl className="rounded-2xl border border-gray-100 p-4 md:p-6 grid gap-4 md:grid-cols-2 bg-white">
        <div>
          <dt className="text-sm text-(--muted-foreground)">Full name</dt>
          <dd className="font-semibold text-(--primary-color)">{user.name}</dd>
        </div>
        <div>
          <dt className="text-sm text-(--muted-foreground)">Email</dt>
          <dd className="font-semibold text-(--primary-color) break-all">{user.email}</dd>
        </div>
      </dl>

      <ChangePasswordForm />
    </div>
  );
}
