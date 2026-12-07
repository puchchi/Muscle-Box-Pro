import { ViewAsFrame } from "@/pages/admin/partners/ViewAsFrame";

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ partnerId: string }> }) {
  const { partnerId } = await params;
  return <ViewAsFrame partnerId={partnerId}>{children}</ViewAsFrame>;
}
