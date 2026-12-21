import { redirect } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import AdminRequestInbox from "@/components/dashboard/AdminRequestInbox";
import { auth } from "@/lib/auth";
import { isAdminEmail } from "@/lib/admin";
import { getAdminCustomizationRequests } from "@/app/actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Request Inbox | KitAHub",
  description: "Review customization requests sent by signed-in users.",
};

export default async function AdminRequestsPage() {
  const session = await auth();
  if (!isAdminEmail(session?.user?.email)) redirect("/buy");

  const result = await getAdminCustomizationRequests();
  if (!result?.ok) redirect("/buy");

  return (
    <DashboardLayout>
      <AdminRequestInbox requests={result.requests} />
    </DashboardLayout>
  );
}
