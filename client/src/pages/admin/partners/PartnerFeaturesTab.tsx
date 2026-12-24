"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { fetchPartnerFeatureCatalog, setPartnerFeatures } from "@/lib/partnersApi";
import type { Partner, PartnerFeature } from "@shared/admin/partners";
import { Card, ErrorPanel, SuccessPanel } from "../AdminUi";

export const sameFeatures = (a: ReadonlyArray<string>, b: ReadonlyArray<string>): boolean => a.length === b.length && a.every((key) => b.includes(key));

// Keys the catalog no longer lists are dropped, so saving never sends one the backend would refuse.
export const featuresToSend = (selected: ReadonlySet<string>, catalog: ReadonlyArray<Pick<PartnerFeature, "key">>): string[] =>
  catalog.map((f) => f.key).filter((key) => selected.has(key));

export function PartnerFeaturesTab({
  partner,
  onChanged,
  onDirtyChange,
}: {
  partner: Partner;
  onChanged: (partner: Partner) => void;
  onDirtyChange?: (dirty: boolean) => void;
}) {
  const [catalog, setCatalog] = useState<PartnerFeature[] | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set(partner.features));
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [problem, setProblem] = useState<{ message: string; issues: string[] } | null>(null);

  const load = useCallback(() => {
    setProblem(null);
    void fetchPartnerFeatureCatalog().then((result) => {
      if (!result.ok) return setProblem({ message: result.error.message, issues: result.issues });
      setCatalog(result.data.items);
    });
  }, []);

  useEffect(() => load(), [load]);

  useEffect(() => {
    setSelected(new Set(partner.features));
  }, [partner.version, partner.features]);

  const send = featuresToSend(selected, catalog ?? []);
  const unchanged = sameFeatures(send, partner.features.filter((key) => catalog?.some((f) => f.key === key)));

  const dirty = catalog !== null && !unchanged;

  useEffect(() => {
    onDirtyChange?.(dirty);
    return () => onDirtyChange?.(false);
  }, [dirty, onDirtyChange]);

  function toggle(key: string, on: boolean) {
    setNotice(null);
    setSelected((current) => {
      const next = new Set(current);
      if (on) next.add(key);
      else next.delete(key);
      return next;
    });
  }

  async function save() {
    setSaving(true);
    const result = await setPartnerFeatures(partner.partnerId, send, partner.version);
    setSaving(false);
    if (!result.ok) return setProblem({ message: result.error.message, issues: result.issues });
    setProblem(null);
    setNotice("Saved. It applies on their next request.");
    onChanged(result.data.partner);
  }

  return (
    <div className="max-w-2xl space-y-4">
      {problem && <ErrorPanel message={problem.message} issues={problem.issues} testId="partner-features-error" onRetry={catalog === null ? load : undefined} />}
      {notice && <SuccessPanel testId="partner-features-notice">{notice}</SuccessPanel>}
      <Card
        title="Features"
        note="Everything is off until you turn it on. A feature works on this partner's own machines and its own entries only."
        testId="card-partner-features"
      >
        {catalog === null ? (
          <p className="px-4 py-4 text-sm text-muted-foreground sm:px-5">{problem ? "" : "Loading…"}</p>
        ) : (
          <ul className="divide-y divide-border/70" data-testid="partner-features-list">
            {catalog.map((feature) => (
              <li key={feature.key} className="flex items-start gap-4 px-4 py-3 sm:px-5" data-testid={`feature-${feature.key}`}>
                <label className="flex min-w-0 flex-1 cursor-pointer items-start gap-3">
                  <Switch checked={selected.has(feature.key)} onCheckedChange={(on) => toggle(feature.key, on)} aria-label={feature.label} data-testid={`switch-${feature.key}`} className="mt-0.5" />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-foreground">{feature.label}</span>
                    <span className="block text-xs text-muted-foreground">{feature.description}</span>
                    {feature.grants.length > 0 && (
                      <details className="mt-1 text-xs text-muted-foreground">
                        <summary className="cursor-pointer font-semibold text-primary" data-testid={`grants-${feature.key}`}>
                          What it unlocks ({feature.grants.length})
                        </summary>
                        <ul className="mt-1 space-y-0.5 font-mono">
                          {feature.grants.map((grant) => (
                            <li key={grant}>{grant}</li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </span>
                </label>
              </li>
            ))}
          </ul>
        )}
        <div className="border-t border-border/70 px-4 py-3 sm:px-5">
          <Button type="button" onClick={save} disabled={saving || unchanged || catalog === null} className="rounded-xl cursor-pointer" data-testid="button-save-features">
            {saving ? "Saving…" : "Save"}
          </Button>
        </div>
      </Card>
    </div>
  );
}
