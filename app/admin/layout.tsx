import { AdminHost } from "@/pages/admin/AdminShell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AdminHost>{children}</AdminHost>;
}
