import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ViewerRole } from "@shared/admin/viewerSchema";
import { ConsolePage } from "./ConsolePage";
import { matchConsoleRoute } from "./consoleRoutes";

type Props = { params: Promise<{ slug?: string[] }> };

export function consoleRoute(role: ViewerRole) {
  return {
    async generateMetadata({ params }: Props): Promise<Metadata> {
      const match = matchConsoleRoute((await params).slug);
      return { title: `${match?.route.title ?? "Not found"} | MBP machines`, robots: { index: false, follow: false } };
    },
    async Page({ params }: Props) {
      const match = matchConsoleRoute((await params).slug);
      if (!match) notFound();
      return <ConsolePage role={role} routeId={match.route.id} params={match.params} />;
    },
  };
}
