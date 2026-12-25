import { getAddresses } from "@/lib/account/account";
import AddressList from "../_components/address-list";

export default async function AddressesPage() {
  const addresses = await getAddresses();

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-gray-100 bg-(--primary-color)/5 p-4 md:p-5">
        <h2 className="text-2xl font-bold text-(--primary-color)">Address Book</h2>
        <p className="text-sm text-(--muted-foreground) mt-1">Manage where your orders are delivered.</p>
      </div>

      <AddressList addresses={addresses} />
    </div>
  );
}
