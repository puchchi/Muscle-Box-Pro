import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { matchConsoleRoute } from "@/pages/admin/machines/consoleRoutes";
import { ViewAsConsolePage } from "@/pages/admin/partners/ViewAsPages";

type Props = { params: Promise<{ slug?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const match = matchConsoleRoute((await params).slug);
  return { title: `${match?.route.title ?? "Not found"} | Viewing as a partner`, robots: { index: false, follow: false } };
}

export default async function Page({ params }: Props) {
  const match = matchConsoleRoute((await params).slug);
  if (!match) notFound();
  return <ViewAsConsolePage routeId={match.route.id} params={match.params} />;
}
