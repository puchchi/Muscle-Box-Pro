"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { renameRelease } from "@/lib/appsApi";
import type { Release } from "@shared/admin/appsSchema";
import { appVersionLabel } from "./appRules";
import { APP_NAME_MAX } from "./appsRules";
import { MachineDialog, ProblemPanel, type Problem } from "./MachinesUi";

export function AppNameDialog({ release, onClose, onSaved }: { release: Release; onClose: () => void; onSaved: (release: Release) => void }) {
  const [name, setName] = useState(release.appName);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [saving, setSaving] = useState(false);

  async function save() {
    const trimmed = name.trim();
    if (trimmed.length > APP_NAME_MAX) {
      setProblem({ message: `Up to ${APP_NAME_MAX} characters.`, issues: [] });
      return;
    }
    setSaving(true);
    setProblem(null);
    const result = await renameRelease(release.versionCode, trimmed);
    setSaving(false);
    if (!result.ok) {
      setProblem({ message: result.error.fieldErrors?.appName ?? result.error.message, issues: result.issues });
      return;
    }
    onSaved(result.data.release);
  }

  return (
    <MachineDialog
      open
      onClose={() => !saving && onClose()}
      title="App name"
      description={`Shown next to ${appVersionLabel(release.versionName, release.versionCode)} to tell builds apart, for example one made for a client.`}
      testId="app-name-dialog"
      footer={
        <>
          <Button type="button" variant="outline" onClick={onClose} disabled={saving} className="rounded-xl cursor-pointer">
            Cancel
          </Button>
          <Button type="button" onClick={save} disabled={saving} className="rounded-xl cursor-pointer" data-testid="button-save-app-name">
            {saving ? "Saving…" : "Save"}
          </Button>
        </>
      }
    >
      <ProblemPanel problem={problem} testId="app-name-error" />
      <Input
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="For example: Acme Gym"
        aria-label="App name"
        className="h-10 rounded-xl bg-secondary/50 border-border"
        data-testid="input-app-name"
      />
    </MachineDialog>
  );
}
