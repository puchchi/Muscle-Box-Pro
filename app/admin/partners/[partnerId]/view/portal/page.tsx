import type { Metadata } from "next";
import { ViewAsPortalPage } from "@/pages/admin/partners/ViewAsPages";

export const metadata: Metadata = {
  title: "Viewing as a partner | MBP admin",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <ViewAsPortalPage />;
}
