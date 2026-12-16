import type { Alert, AlertState } from "@shared/admin/opsSchema";

export const ALERT_STATE_LABEL: Record<AlertState, { text: string; className: string }> = {
  open: { text: "Open", className: "bg-rose-400/15 text-rose-200" },
  acknowledged: { text: "Acknowledged", className: "bg-amber-400/15 text-amber-200" },
  resolved: { text: "Resolved", className: "bg-emerald-400/15 text-emerald-200" },
};

export const ALERT_LEVEL_LABEL: Record<Alert["level"], { text: string; className: string }> = {
  I: { text: "Info", className: "bg-sky-400/10 text-sky-200" },
  W: { text: "Warning", className: "bg-amber-400/15 text-amber-200" },
  E: { text: "Error", className: "bg-rose-400/15 text-rose-200" },
};

export const TIMELINE_LEVEL_LABEL: Record<string, { text: string; className: string }> = {
  ...ALERT_LEVEL_LABEL,
};
