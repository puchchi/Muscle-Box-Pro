import type { GsState, MachineRow, UpdateState } from "@shared/admin/machinesSchema";

export type AppFacts = Pick<
  MachineRow,
  | "appVersionCode"
  | "appVersionName"
  | "appBuild"
  | "appReportedAt"
  | "updateState"
  | "updateTarget"
  | "updateError"
  | "gsApps"
  | "gsEnabled"
  | "offeredVersionCode"
>;

// The backend leaves these keys out for anyone who is not an admin; null means the machine has not reported.
export const seesApp = (facts: AppFacts): boolean => facts.appVersionCode !== undefined;

export const APP_STALE_MS = 5 * 60 * 1000;

export const isStaleReport = (reportedAt: string | null | undefined, now = Date.now()): boolean =>
  !reportedAt || now - new Date(reportedAt).getTime() > APP_STALE_MS;

export const UPDATE_STATE_LABEL: Record<UpdateState, { text: string; className: string }> = {
  idle: { text: "Up to date", className: "bg-secondary text-muted-foreground" },
  downloading: { text: "Downloading", className: "bg-sky-400/15 text-sky-200" },
  waiting: { text: "Waiting for a quiet moment", className: "bg-amber-400/15 text-amber-200" },
  installing: { text: "Installing", className: "bg-sky-400/15 text-sky-200" },
  failed: { text: "Update failed", className: "bg-rose-400/15 text-rose-200" },
};

export const UPDATE_FILTER_OPTIONS: ReadonlyArray<{ value: UpdateState; label: string }> = [
  { value: "failed", label: "Failed" },
  { value: "waiting", label: "Waiting" },
  { value: "downloading", label: "Downloading" },
  { value: "installing", label: "Installing" },
];

export const GS_APP_LABEL: Record<string, string> = {
  "com.yj.coffeemachines": "Vendor vending app",
  "com.gs.operation": "Vendor support tool",
};

export const GS_STATE_LABEL: Record<GsState, { text: string; className: string }> = {
  absent: { text: "Absent", className: "text-muted-foreground" },
  disabled: { text: "Disabled", className: "text-muted-foreground" },
  enabled: { text: "Enabled", className: "font-semibold text-rose-300" },
};

export const gsAppLabel = (packageName: string): string => GS_APP_LABEL[packageName] ?? packageName;

export const appVersionLabel = (name: string | null | undefined, code: number | null | undefined): string =>
  name ? `${name} (${code ?? "?"})` : code != null ? String(code) : "—";

export const releaseNames = (releases: ReadonlyArray<{ versionCode: number; versionName: string }>): ReadonlyMap<number, string> =>
  new Map(releases.map((r) => [r.versionCode, r.versionName]));

export const releaseApps = (releases: ReadonlyArray<{ versionCode: number; appName?: string | null }>): ReadonlyMap<number, string> =>
  new Map(releases.flatMap((r) => (r.appName ? [[r.versionCode, r.appName] as const] : [])));

export const versionByCode = (code: number, names: ReadonlyMap<number, string>): string => appVersionLabel(names.get(code), code);
