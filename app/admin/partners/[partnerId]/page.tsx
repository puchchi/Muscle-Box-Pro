import { Suspense } from "react";
import type { Metadata } from "next";
import AdminPartnerDetail from "@/pages/admin/AdminPartnerDetail";
import { AdminChecking } from "@/pages/admin/AdminShell";

export const metadata: Metadata = {
  title: "Partner | MBP admin",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ partnerId: string }> }) {
  const { partnerId } = await params;
  return (
    <Suspense fallback={<AdminChecking />}>
      <AdminPartnerDetail partnerId={partnerId} />
    </Suspense>
  );
}
