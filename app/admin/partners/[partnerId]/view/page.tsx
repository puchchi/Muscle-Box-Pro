import { redirect } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ partnerId: string }> }) {
  const { partnerId } = await params;
  redirect(`/admin/partners/${encodeURIComponent(partnerId)}/view/console`);
}
