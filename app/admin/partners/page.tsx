import { Suspense } from "react";
import type { Metadata } from "next";
import AdminPartners from "@/pages/admin/AdminPartners";
import { AdminChecking } from "@/pages/admin/AdminShell";

export const metadata: Metadata = {
  title: "Partners | MBP admin",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <Suspense fallback={<AdminChecking />}>
      <AdminPartners />
    </Suspense>
  );
}
