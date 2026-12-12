import { Suspense } from "react";
import type { Metadata } from "next";
import AdminPartnerNew from "@/pages/admin/AdminPartnerNew";
import { AdminChecking } from "@/pages/admin/AdminShell";

export const metadata: Metadata = {
  title: "Add a partner | MBP admin",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Suspense fallback={<AdminChecking />}>
      <AdminPartnerNew />
    </Suspense>
  );
}
