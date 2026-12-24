"use client";

import { useLayoutEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import type { AdminSession } from "@/lib/adminSession";
import { adminViewer } from "@shared/admin/viewerSchema";
import { formatIstDateTime } from "./adminFormat";
import { useConsoleHost } from "./machines/consoleHost";
import { ViewerProvider } from "./machines/viewer";

/**
 * The business pages (overview, partners, inbox, enquiries, documents) sit in the same chrome as the
 * machine pages. The layout owns the sidebar and top bar; a page only says who is signed in and which
 * menu item it is.
 */
const SECTIONS: ReadonlyArray<readonly [prefix: string, id: "partners" | "inbox" | "leads" | "documents"]> = [
  ["/admin/partners", "partners"],
  ["/admin/gyms", "partners"],
  ["/admin/franchises", "partners"],
  ["/admin/inbox", "inbox"],
  ["/admin/leads", "leads"],
  ["/admin/documents", "documents"],
];

const sectionOf = (pathname: string) => SECTIONS.find(([prefix]) => pathname.startsWith(prefix))?.[1] ?? "overview";

export function AdminShell({ session, children }: { session: AdminSession; children: React.ReactNode }) {
  const host = useConsoleHost();
  const pathname = usePathname() ?? "";
  const viewer = useMemo(() => adminViewer(session.displayName, session.email), [session.displayName, session.email]);
  const section = sectionOf(pathname);
  const register = host?.register;
  const sessionNote = `Session ends ${session.expiresAt ? formatIstDateTime(session.expiresAt) : "Unknown"}`;

  useLayoutEffect(() => register?.({ session: viewer, section, sessionNote }), [register, viewer, section, sessionNote]);

  return <ViewerProvider value={viewer}>{children}</ViewerProvider>;
}

export function ContentSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8" aria-hidden>
      <div className="h-8 w-64 animate-pulse rounded-lg bg-secondary" />
      <div className="mt-3 h-4 w-80 max-w-full animate-pulse rounded bg-secondary/60" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-2xl border border-border bg-card" />
        ))}
      </div>
    </div>
  );
}

/** The shell's shape in skeleton, for every page while its guard is still asking. Once the sidebar is on screen only the content is drawn. */
export function AdminChecking() {
  const consoleHost = useConsoleHost();
  if (consoleHost?.hasChrome) {
    return (
      <div role="status" aria-busy="true">
        <span className="sr-only">Loading</span>
        <ContentSkeleton />
      </div>
    );
  }
  return (
    <div className="dark theme-console min-h-screen bg-background text-foreground lg:flex" role="status" aria-busy="true">
      <span className="sr-only">Loading</span>
      <aside className="hidden w-60 shrink-0 border-r border-border bg-card p-5 lg:block" aria-hidden>
        <div className="h-4 w-24 animate-pulse rounded bg-secondary" />
        <div className="mt-8 space-y-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-8 animate-pulse rounded-lg bg-secondary/60" />
          ))}
        </div>
      </aside>
      <div className="min-w-0 flex-1">
        <div className="h-14 border-b border-border" aria-hidden />
        <ContentSkeleton />
      </div>
    </div>
  );
}
