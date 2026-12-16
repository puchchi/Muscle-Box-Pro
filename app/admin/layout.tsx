import { ConsoleHost } from "@/pages/admin/machines/MachinesShell";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <ConsoleHost>{children}</ConsoleHost>;
}
