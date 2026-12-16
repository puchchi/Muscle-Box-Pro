import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ViewerRole } from "@shared/admin/viewerSchema";
import { ConsolePage } from "./ConsolePage";
import { matchConsoleRoute } from "./consoleRoutes";

type Props = { params: Promise<{ slug?: string[] }> };

// `/admin` is the overview, so the admin's machine list lives at `/admin/machines`.
const slugOf = async (role: ViewerRole, { params }: Props) => {
  const { slug } = await params;
  return role === "admin" && slug?.[0] === "machines" ? slug.slice(1) : slug;
};

export function consoleRoute(role: ViewerRole) {
  return {
    async generateMetadata(props: Props): Promise<Metadata> {
      const match = matchConsoleRoute(await slugOf(role, props));
      return { title: `${match?.route.title ?? "Not found"} | MBP machines`, robots: { index: false, follow: false } };
    },
    async Page(props: Props) {
      const match = matchConsoleRoute(await slugOf(role, props));
      if (!match) notFound();
      return <ConsolePage role={role} routeId={match.route.id} params={match.params} />;
    },
  };
}
