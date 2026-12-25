import { Suspense } from "react";
import { Mail, MailOpen } from "lucide-react";
import { SpecificSkeletonPageLayout } from "@/components/ui/skeleton-components";
import { StatsCard } from "@/app/(old)/admin/_components/stats-card";
import AdminPageHeader from "@/app/(old)/admin/_components/admin-page-header";
import MessageFiltersProvider from "@/app/(old)/admin/messages/_components/message-filters-provider";
import MessageFiltersView from "@/app/(old)/admin/messages/_components/message-filters-view";
import MessageTableView from "@/app/(old)/admin/messages/_components/message-table-view";
import { getContactMessages } from "@/lib/admin/inbox";

async function MessagesSection() {
  const messages = await getContactMessages();
  const unread = messages.filter((m) => !m.isRead).length;

  const cards = [
    { label: "Total Messages", value: messages.length, icon: Mail, color: "bg-blue-500/20" },
    { label: "Unread", value: unread, icon: MailOpen, color: "bg-amber-500/20" },
  ];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Contact Messages"
        subtitle={`View and manage messages from the contact form. ${messages.length} messages received.`}
        breadcrumb="Home › Messages"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        <StatsCard cards={cards} />
      </div>

      <MessageFiltersView />
      <MessageTableView messages={messages} />
    </div>
  );
}

export default async function MessagesPage() {
  return (
    <MessageFiltersProvider>
      <Suspense fallback={<SpecificSkeletonPageLayout statsCards={1} tableRows={8} />}>
        <MessagesSection />
      </Suspense>
    </MessageFiltersProvider>
  );
}
