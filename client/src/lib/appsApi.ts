import * as z from "zod";
import { machineCall, queryString, type MachineCall } from "./adminMachineApi";
import { deletedSchema, uploadStartSchema } from "@shared/admin/machinesSchema";
import {
  auditSchema,
  offerEnvelopeSchema,
  offersSchema,
  releaseEnvelopeSchema,
  releasesSchema,
  type OfferInput,
} from "@shared/admin/appsSchema";
import { APK_CONTENT_TYPE } from "@/pages/admin/machines/appsRules";

const seg = encodeURIComponent;

export const fetchReleases = () => machineCall(releasesSchema, "GET", "/apps/releases");

export const createRelease = (uploadId: string) => machineCall(releaseEnvelopeSchema, "POST", "/apps/releases", { uploadId });

export const renameRelease = (versionCode: number, appName: string) =>
  machineCall(releaseEnvelopeSchema, "PATCH", `/apps/releases/${versionCode}`, { appName });

export const deleteRelease = (versionCode: number) =>
  machineCall(deletedSchema, "DELETE", `/apps/releases/${versionCode}`);

export const fetchOffers = (state: "pending" | "active" | "closed") =>
  machineCall(offersSchema, "GET", `/apps/offers${queryString({ state })}`);

export const requestOffer = (input: OfferInput) => machineCall(offerEnvelopeSchema, "POST", "/apps/offers", input);

export const approveOffer = (id: string) => machineCall(offerEnvelopeSchema, "POST", `/apps/offers/${seg(id)}/approve`);

export const rejectOffer = (id: string) => machineCall(offerEnvelopeSchema, "POST", `/apps/offers/${seg(id)}/reject`);

export const stopOffer = (id: string) => machineCall(offerEnvelopeSchema, "POST", `/apps/offers/${seg(id)}/stop`);

export const fetchAudit = (cursor: string | null) => machineCall(auditSchema, "GET", `/apps/audit${queryString({ cursor })}`);

const UPLOAD_FAILED = {
  code: "network",
  message: "The file didn't upload. Check your connection and try again.",
} as const;

// fetch cannot report upload progress, so the PUT goes through XMLHttpRequest.
function put(url: string, headers: Record<string, string>, file: File, onProgress: (fraction: number) => void): Promise<boolean> {
  return new Promise((resolve) => {
    const request = new XMLHttpRequest();
    request.open("PUT", url);
    for (const [name, value] of Object.entries(headers)) request.setRequestHeader(name, value);
    request.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(event.loaded / event.total);
    };
    request.onload = () => resolve(request.status >= 200 && request.status < 300);
    request.onerror = () => resolve(false);
    request.send(file);
  });
}

export async function uploadApk(file: File, onProgress: (fraction: number) => void): Promise<MachineCall<{ uploadId: string }>> {
  const started = await machineCall(uploadStartSchema, "POST", "/uploads", {
    kind: "apk",
    fileName: file.name,
    contentType: APK_CONTENT_TYPE,
    size: file.size,
  });
  if (!started.ok) return started;
  if (!(await put(started.data.url, started.data.headers, file, onProgress))) return { ok: false, error: UPLOAD_FAILED, issues: [] };
  const done = await machineCall(z.object({}).passthrough(), "POST", `/uploads/${seg(started.data.uploadId)}/complete`);
  return done.ok ? { ok: true, data: { uploadId: started.data.uploadId } } : done;
}
