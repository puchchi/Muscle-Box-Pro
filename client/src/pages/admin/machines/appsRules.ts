import type { Offer } from "@shared/admin/appsSchema";
import type { MachineRow } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";

export const APK_CONTENT_TYPE = "application/vnd.android.package-archive";
export const APK_MAX_BYTES = 100 * 1024 * 1024;
export const MAX_OFFER_MACHINES = 50;

export function apkProblem(file: { name: string; size: number }): string | null {
  if (!file.name.toLowerCase().endsWith(".apk")) return "Pick the app's .apk file.";
  if (file.size === 0) return "That file is empty.";
  if (file.size > APK_MAX_BYTES) return "The file is over 100 MB.";
  return null;
}

export function formatSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export function offerProblem(serials: readonly string[]): string | null {
  if (serials.length === 0) return "Tick at least one machine.";
  if (serials.length > MAX_OFFER_MACHINES) return `One request covers up to ${MAX_OFFER_MACHINES} machines.`;
  return null;
}

export function offerSummary(versionName: string, machines: number): string {
  return `Send ${versionName} to ${machines} ${machines === 1 ? "machine" : "machines"}`;
}

// The backend enforces this; the page only explains why the button is off.
export function approveBlock(offer: Pick<Offer, "requestedBy">, viewer: Pick<MachineViewer, "email" | "name">): string | null {
  const requester = offer.requestedBy?.trim().toLowerCase();
  if (!requester) return null;
  const mine = [viewer.email, viewer.name].some((v) => v && v.trim().toLowerCase() === requester);
  return mine ? "Another admin must approve this" : null;
}

export const hasReported = (row: Pick<MachineRow, "appVersionCode">): boolean => row.appVersionCode != null;

export function matchesMachine(row: Pick<MachineRow, "sn" | "name" | "deviceExtNo">, text: string): boolean {
  const needle = text.trim().toLowerCase();
  if (!needle) return true;
  return [row.deviceExtNo, row.name, row.sn].some((v) => v?.toLowerCase().includes(needle));
}

export function auditActionLabel(action: string): string {
  const spaced = action.replace(/[._-]+/g, " ").trim();
  return spaced ? spaced.charAt(0).toUpperCase() + spaced.slice(1) : "—";
}
