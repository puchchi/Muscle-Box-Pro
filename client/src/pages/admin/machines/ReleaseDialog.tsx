"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { createRelease, uploadApk } from "@/lib/appsApi";
import type { Release } from "@shared/admin/appsSchema";
import { Field, Fields } from "../AdminUi";
import { apkProblem, formatSize } from "./appsRules";
import { MachineDialog } from "./MachinesUi";

type Step =
  | { name: "pick" }
  | { name: "uploading"; fileName: string; progress: number }
  | { name: "uploaded"; fileName: string; uploadId: string }
  | { name: "creating"; fileName: string }
  | { name: "created"; release: Release };

export function ReleaseDialog({ onClose, onCreated }: { onClose: () => void; onCreated: (release: Release) => void }) {
  const [step, setStep] = useState<Step>({ name: "pick" });
  const [refusal, setRefusal] = useState<string | null>(null);
  const input = useRef<HTMLInputElement>(null);

  async function pick(file: File | undefined) {
    if (!file) return;
    const problem = apkProblem(file);
    if (problem) {
      setRefusal(problem);
      return;
    }
    setRefusal(null);
    setStep({ name: "uploading", fileName: file.name, progress: 0 });
    const result = await uploadApk(file, (progress) => setStep({ name: "uploading", fileName: file.name, progress }));
    if (!result.ok) {
      setRefusal(result.error.message);
      setStep({ name: "pick" });
      return;
    }
    setStep({ name: "uploaded", fileName: file.name, uploadId: result.data.uploadId });
  }

  async function create(fileName: string, uploadId: string) {
    setRefusal(null);
    setStep({ name: "creating", fileName });
    const result = await createRelease(uploadId);
    if (!result.ok) {
      setRefusal(result.error.fieldErrors?.file ?? result.error.message);
      setStep({ name: "pick" });
      return;
    }
    setStep({ name: "created", release: result.data.release });
    onCreated(result.data.release);
  }

  const busy = step.name === "uploading" || step.name === "creating";

  return (
    <MachineDialog
      open
      onClose={() => !busy && onClose()}
      title="New release"
      description="Choose the app file (.apk). We check it and show you the version we found."
      testId="release-dialog"
      footer={
        step.name === "created" ? (
          <Button type="button" onClick={onClose} className="rounded-xl cursor-pointer" data-testid="button-release-done">
            Done
          </Button>
        ) : (
          <>
            <Button type="button" variant="outline" onClick={onClose} disabled={busy} className="rounded-xl cursor-pointer">
              Cancel
            </Button>
            <Button
              type="button"
              onClick={() => step.name === "uploaded" && create(step.fileName, step.uploadId)}
              disabled={step.name !== "uploaded"}
              className="rounded-xl cursor-pointer"
              data-testid="button-create-release"
            >
              {step.name === "creating" ? "Checking the file…" : "Add this version"}
            </Button>
          </>
        )
      }
    >
      {refusal && (
        <p role="alert" className="rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200" data-testid="release-refusal">
          {refusal}
        </p>
      )}

      {(step.name === "pick" || step.name === "uploaded") && (
        <div className="space-y-2">
          <input
            ref={input}
            type="file"
            accept=".apk,application/vnd.android.package-archive"
            onChange={(event) => void pick(event.target.files?.[0])}
            className="block w-full text-sm text-foreground file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-secondary file:px-3 file:py-2 file:text-sm file:font-semibold file:text-foreground"
            data-testid="input-apk"
          />
          {step.name === "uploaded" && (
            <p className="text-sm text-emerald-200" data-testid="release-uploaded">
              {step.fileName} uploaded. Press Add this version to check it.
            </p>
          )}
        </div>
      )}

      {step.name === "uploading" && (
        <div data-testid="release-uploading">
          <p className="mb-2 text-sm text-foreground">Uploading {step.fileName}…</p>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(step.progress * 100)}
            className="h-2 overflow-hidden rounded-full bg-secondary"
          >
            <div className="h-full bg-primary transition-[width]" style={{ width: `${Math.round(step.progress * 100)}%` }} />
          </div>
          <p className="mt-1 text-xs tabular-nums text-muted-foreground">{Math.round(step.progress * 100)}%</p>
        </div>
      )}

      {step.name === "creating" && <p className="text-sm text-muted-foreground">Reading {step.fileName}…</p>}

      {step.name === "created" && (
        <div data-testid="release-found">
          <p className="mb-2 text-sm font-semibold text-emerald-200">
            Version {step.release.versionName} ({step.release.versionCode}) added.
          </p>
          <Fields>
            <Field label="Version" value={`${step.release.versionName} (${step.release.versionCode})`} />
            <Field label="App name" value={step.release.appName || null} />
            <Field label="Size" value={formatSize(step.release.size)} />
            <Field label="SHA-256" value={step.release.sha256 ?? null} mono />
            <Field label="Signed by" value={step.release.signedBy} />
          </Fields>
        </div>
      )}
    </MachineDialog>
  );
}
