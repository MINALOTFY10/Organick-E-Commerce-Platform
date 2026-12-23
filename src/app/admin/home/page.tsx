import { Suspense } from "react";
import AdminPageHeader from "@/app/admin/_components/admin-page-header";
import { getCurrentHomeSettings } from "@/lib/admin/home-settings";
import { MakersDesignPicker } from "./_components/makers-design-picker";

async function MakersSection() {
  const { makersDesign } = await getCurrentHomeSettings();
  return <MakersDesignPicker chosen={makersDesign} />;
}

export default function AdminHomePage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader title="Home page" subtitle="Choose how the makers section looks. Visitors see the change at once." />
      <Suspense fallback={<p className="text-gray-400">Loading the designs…</p>}>
        <MakersSection />
      </Suspense>
    </div>
  );
}
