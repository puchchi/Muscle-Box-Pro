"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { fetchPartner } from "@/lib/partnersApi";
import { hasOnboarding, isHostType } from "@shared/admin/partnerTypes";
import type { Partner } from "@shared/admin/partners";
import { useAdminGuard } from "./useAdminGuard";
import { AdminChecking, AdminShell } from "./AdminShell";
import { ErrorPanel } from "./AdminUi";
import { useUnsavedGuard } from "./pageState";
import { PartnerStatusPill, PartnerTypePill } from "./partners/partnerUi";
import { PartnerProfileTab } from "./partners/PartnerProfileTab";
import { PartnerFeaturesTab } from "./partners/PartnerFeaturesTab";
import { PartnerLoginTab } from "./partners/PartnerLoginTab";
import { PartnerMachinesTab } from "./partners/PartnerMachinesTab";
import { PartnerMaterialSetTab } from "./partners/PartnerMaterialSetTab";
import { PartnerOnboardingTab } from "./partners/PartnerOnboardingTab";

export type PartnerTab = "profile" | "machines" | "features" | "material-set" | "onboarding" | "login";

export function tabsFor(partner: Pick<Partner, "partnerType">): { id: PartnerTab; label: string }[] {
  return [
    { id: "profile", label: "Profile" },
    { id: "machines", label: "Machines" },
    ...(isHostType(partner.partnerType) ? [{ id: "features" as const, label: "Features" }] : []),
    { id: "material-set", label: "Ingredient set" },
    ...(hasOnboarding(partner.partnerType) ? [{ id: "onboarding" as const, label: "Onboarding" }] : []),
    { id: "login", label: "Login" },
  ];
}

const viewAsBlock = (partner: { partnerType: string; status: string }): string | null => {
  if (partner.status === "draft") return "A draft has no account yet, so there is nothing to view.";
  if (partner.partnerType === "franchise") return "Viewing a franchise is not supported by the server yet.";
  return null;
};

export default function AdminPartnerDetail({ partnerId }: { partnerId: string }) {
  const guard = useAdminGuard();
  const router = useRouter();
  const search = useSearchParams();
  const [partner, setPartner] = useState<Partner | null>(null);
  const [problem, setProblem] = useState<{ message: string; issues: string[] } | null>(null);
  const [tab, setTab] = useState<string>(search?.get("tab") ?? "profile");
  const [dirty, setDirty] = useState(false);
  const confirmLeave = useUnsavedGuard(dirty);

  const load = useCallback(async () => {
    const result = await fetchPartner(partnerId);
    if (!result.ok) {
      setProblem({ message: result.error.message, issues: result.issues });
      return;
    }
    setProblem(null);
    setPartner(result.data.partner);
  }, [partnerId]);

  useEffect(() => {
    if (guard.state === "ready") void load();
  }, [guard.state, load]);

  if (guard.state !== "ready") return <AdminChecking />;

  const tabs = partner ? tabsFor(partner) : [];
  const active = tabs.some((t) => t.id === tab) ? tab : "profile";
  const open = (next: string) => {
    if (next === active || !confirmLeave()) return;
    setDirty(false);
    setTab(next);
    router.replace(`/admin/partners/${encodeURIComponent(partnerId)}?tab=${next}`, { scroll: false });
  };

  return (
    <AdminShell session={guard.session}>
      <div className="mb-5">
        <p className="mb-1 text-sm">
          <Link href="/admin/partners" className="text-muted-foreground hover:underline" data-testid="link-back">
            Back to partners
          </Link>
        </p>
        {partner ? (
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="font-display text-2xl font-black tracking-tight text-foreground" data-testid="admin-partner-heading">
              {partner.name || partner.email}
            </h1>
            <PartnerTypePill type={partner.partnerType} testId="partner-type" />
            <PartnerStatusPill status={partner.status} testId="partner-status" />
            <div className="ml-auto flex gap-2">
              {viewAsBlock(partner) ? (
                <Button variant="outline" size="sm" className="rounded-xl" disabled title={viewAsBlock(partner)!} data-testid="view-as-unavailable">
                  <Eye className="h-4 w-4" aria-hidden />
                  View as {partner.name || "partner"}
                </Button>
              ) : (
                <Button asChild variant="outline" size="sm" className="rounded-xl cursor-pointer">
                  <Link href={`/admin/partners/${encodeURIComponent(partner.partnerId)}/view/console`} data-testid="link-view-as-console">
                    <Eye className="h-4 w-4" aria-hidden />
                    View as {partner.name || "partner"}
                  </Link>
                </Button>
              )}
              {partner.partnerType === "gym" && !viewAsBlock(partner) && (
                <Button asChild variant="outline" size="sm" className="rounded-xl cursor-pointer">
                  <Link href={`/admin/partners/${encodeURIComponent(partner.partnerId)}/view/portal`} data-testid="link-view-as-portal">
                    Portal
                  </Link>
                </Button>
              )}
            </div>
          </div>
        ) : (
          <h1 className="font-display text-2xl font-black tracking-tight text-foreground">{problem ? "Partner" : "Loading…"}</h1>
        )}
      </div>

      {problem && <ErrorPanel message={problem.message} issues={problem.issues} testId="admin-partner-error" />}

      {partner && (
        <Tabs value={active} onValueChange={open}>
          <TabsList className="mb-4 h-auto flex-wrap" data-testid="partner-tabs">
            {tabs.map((t) => (
              <TabsTrigger key={t.id} value={t.id} className="min-h-9" data-testid={`tab-${t.id}`}>
                {t.label}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value="profile">
            <PartnerProfileTab partner={partner} onSaved={setPartner} onReload={() => void load()} onDirtyChange={setDirty} />
          </TabsContent>
          <TabsContent value="machines">
            <PartnerMachinesTab partner={partner} onChanged={() => void load()} />
          </TabsContent>
          <TabsContent value="features">
            <PartnerFeaturesTab partner={partner} onChanged={setPartner} onDirtyChange={setDirty} />
          </TabsContent>
          <TabsContent value="material-set">
            <PartnerMaterialSetTab partner={partner} onChanged={setPartner} onDirtyChange={setDirty} />
          </TabsContent>
          <TabsContent value="onboarding">
            <PartnerOnboardingTab partner={partner} />
          </TabsContent>
          <TabsContent value="login">
            <PartnerLoginTab partner={partner} onChanged={setPartner} inviteFailed={search?.get("invite") === "failed"} />
          </TabsContent>
        </Tabs>
      )}
    </AdminShell>
  );
}
