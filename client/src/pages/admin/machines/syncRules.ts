import { SYNC_LISTS, type ListSync, type MachineSync, type SyncList, type SyncState } from "@shared/admin/opsSchema";

export const SYNC_STATE_LABEL: Record<SyncState, { text: string; className: string }> = {
  live: { text: "Live", className: "bg-emerald-400/15 text-emerald-200" },
  waiting: { text: "Waiting", className: "bg-amber-400/15 text-amber-200" },
  failed: { text: "Failed", className: "bg-rose-400/15 text-rose-200" },
  offline: { text: "Offline", className: "bg-secondary text-muted-foreground" },
  unknown: { text: "Not reported", className: "bg-secondary text-muted-foreground" },
};

export const SYNC_LIST_LABEL: Record<SyncList, string> = {
  menu: "Menu",
  ads: "Ads",
  voices: "Voice prompts",
  payWays: "Payment methods",
  qr: "QR and logo",
};

export const SYNC_OFFLINE_NOTE = "No heartbeat for 3 minutes, so what the machine holds can't be read.";

export function syncHint(list: ListSync, formatTime: (iso: string) => string): string | null {
  const parts: string[] = [];
  if (list.status === "waiting") parts.push("The machine holds an older version.");
  if (list.loadedAt) parts.push(`Last loaded ${formatTime(list.loadedAt)}.`);
  if (list.missing.length > 0) parts.push(`${list.missing.length} file${list.missing.length === 1 ? "" : "s"} not downloaded yet, so ${list.missing.length === 1 ? "it is" : "they are"} not live.`);
  if (list.detail) parts.push(list.detail);
  return parts.length > 0 ? parts.join(" ") : null;
}

export const reportedLists = (machine: MachineSync) =>
  SYNC_LISTS.flatMap((name) => {
    const list = machine.lists[name];
    return list ? [{ name, list }] : [];
  });

export const isOffline = (machine: MachineSync) => machine.overall === "offline";

// A session that ended or a feature switched off hides the panel; it is not something to report.
export const isQuietRefusal = (code: string) => code === "invalid_token" || code === "forbidden";
