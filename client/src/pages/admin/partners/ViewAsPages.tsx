"use client";

import GymDashboard from "@/pages/gym/GymDashboard";
import { AdminChecking } from "../AdminShell";
import { ConsolePage } from "../machines/ConsolePage";
import { useViewAsPartner } from "./ViewAsFrame";

export function ViewAsConsolePage({ routeId, params }: { routeId: string; params: Record<string, string> }) {
  const view = useViewAsPartner();
  if (!view) return <AdminChecking />;
  return <ConsolePage role={view.role} routeId={routeId} params={params} />;
}

export function ViewAsPortalPage() {
  const view = useViewAsPartner();
  if (!view) return <AdminChecking />;
  return <GymDashboard viewAs />;
}
