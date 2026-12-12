"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Link from "next/link";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { fetchViewer } from "@/lib/adminMachineApi";
import { fetchPartner } from "@/lib/partnersApi";
import { setViewAs } from "@/lib/viewAs";
import { PARTNER_TYPE_LABEL } from "@shared/admin/partnerTypes";
import type { Partner } from "@shared/admin/partners";
import type { ViewerRole } from "@shared/admin/viewerSchema";
import { AdminChecking } from "../AdminShell";
import { ErrorPanel } from "../AdminUi";
import { useAdminGuard } from "../useAdminGuard";
import { forgetVerifiedViewer, rememberVerifiedViewer } from "../machines/viewer";

type Ready = { partner: Partner; role: ViewerRole };
type State = { status: "loading" } | { status: "error"; message: string; issues: string[] } | ({ status: "ready" } & Ready);

const ViewAsContext = createContext<Ready | null>(null);

export const useViewAsPartner = (): Ready | null => useContext(ViewAsContext);

export const viewAsRoleFor = (partner: Pick<Partner, "partnerType">): ViewerRole => (partner.partnerType === "franchise" ? "franchise" : "partner");

export const viewAsConsoleBase = (partnerId: string): string => `/admin/partners/${encodeURIComponent(partnerId)}/view/console`;

export function ViewAsBanner({ partner }: { partner: Pick<Partner, "partnerId" | "name" | "partnerType"> }) {
  return (
    <div
      className="fixed bottom-4 left-1/2 z-[60] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-full border border-amber-400/40 bg-card px-4 py-2 text-sm shadow-lg"
      role="status"
      data-testid="view-as-banner"
    >
      <span className="min-w-0 truncate text-foreground">
        Viewing as <span className="font-semibold">{partner.name}</span> ({PARTNER_TYPE_LABEL[partner.partnerType]}). Read only.
      </span>
      <Link
        href={`/admin/partners/${encodeURIComponent(partner.partnerId)}`}
        className="shrink-0 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-foreground hover:bg-secondary/70"
        data-testid="view-as-exit"
      >
        Exit
      </Link>
    </div>
  );
}

// Everything under a view-as route asks the backend as the partner would be asked, read only, and keeps its data apart from the admin's.
export function ViewAsFrame({ partnerId, children }: { partnerId: string; children: React.ReactNode }) {
  const guard = useAdminGuard();
  const [state, setState] = useState<State>({ status: "loading" });
  const [client] = useState(() => new QueryClient());

  useEffect(() => {
    if (guard.state !== "ready") return;
    let cancelled = false;
    (async () => {
      setViewAs(null);
      forgetVerifiedViewer();
      const found = await fetchPartner(partnerId);
      if (cancelled) return;
      if (!found.ok) return setState({ status: "error", message: found.error.message, issues: found.issues });
      const partner = found.data.partner;
      const role = viewAsRoleFor(partner);
      setViewAs({ partnerId, name: partner.name, role, base: viewAsConsoleBase(partnerId) });
      const viewer = await fetchViewer();
      if (cancelled) return;
      if (!viewer.ok) {
        setViewAs(null);
        return setState({ status: "error", message: viewer.error.message, issues: viewer.issues });
      }
      rememberVerifiedViewer(viewer.data);
      setState({ status: "ready", partner, role });
    })();
    return () => {
      cancelled = true;
      setViewAs(null);
      forgetVerifiedViewer();
      client.clear();
    };
  }, [guard.state, partnerId, client]);

  if (guard.state !== "ready" || state.status === "loading") return <AdminChecking />;
  if (state.status === "error") {
    return (
      <div className="dark theme-console min-h-screen bg-background px-4 py-10 text-foreground">
        <div className="mx-auto max-w-xl space-y-4">
          <ErrorPanel message={state.message} issues={state.issues} testId="view-as-error" />
          <Link href={`/admin/partners/${encodeURIComponent(partnerId)}`} className="text-sm font-semibold text-primary hover:underline" data-testid="view-as-back">
            Back to the partner
          </Link>
        </div>
      </div>
    );
  }
  return (
    <QueryClientProvider client={client}>
      <ViewAsContext.Provider value={{ partner: state.partner, role: state.role }}>
        {children}
        <ViewAsBanner partner={state.partner} />
      </ViewAsContext.Provider>
    </QueryClientProvider>
  );
}
