import type { CommandName, LiveStatus, MqttState, RemoteCommand } from "@shared/admin/remoteSchema";
import type { Permission } from "@shared/admin/viewerSchema";

export const COMMAND_POLL_MS = 2_000;
export const LIVE_POLL_MS = 5_000;
export const STALE_STATUS_SECONDS = 15;
export const SESSION_LENGTHS = [60, 120, 300, 600] as const;

export const formatEnrolCode = (code: string) => (code.length === 8 ? `${code.slice(0, 4)} ${code.slice(4)}` : code);

export function formatCountdown(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

export const MQTT_STATE_LABEL: Record<MqttState, { text: string; className: string }> = {
  connected: { text: "Connected", className: "bg-emerald-400/15 text-emerald-200" },
  not_connected: { text: "Not connected", className: "bg-secondary text-muted-foreground" },
  no_certificate: { text: "Not set up", className: "bg-secondary text-muted-foreground" },
  not_issued_to_this_tablet: { text: "Unknown certificate", className: "bg-rose-400/15 text-rose-200" },
};

export type CommandSpec = { name: CommandName; label: string; confirm?: { title: string; message: string; label: string } };

export const COMMAND_PERMISSION: Record<CommandName, Permission> = {
  clean: "remote.clean.edit",
  resetTrack: "remote.clean.edit",
  doorOpen: "remote.door.edit",
  doorClose: "remote.door.edit",
  lock: "remote.lock.edit",
  unlock: "remote.unlock.edit",
  addWater: "remote.water.edit",
  empty: "remote.water.edit",
  uploadLog: "remote.uploadLog.edit",
  reloadAll: "remote.reload.edit",
  restartApp: "remote.restart.edit",
  reboot: "remote.restart.edit",
  uploadSettings: "remote.uploadLog.edit",
  uploadLogs: "remote.uploadLog.edit",
  syncNow: "remote.reload.edit",
  ping: "remote.reload.edit",
  checkUpdate: "remote.reload.edit",
  resendPending: "remote.reload.edit",
  redownloadMedia: "remote.reload.edit",
};

export const allowedCommandGroups = (can: (p: Permission) => boolean) =>
  COMMAND_GROUPS.map((g) => ({ ...g, commands: g.commands.filter((c) => can(COMMAND_PERMISSION[c.name])) })).filter(
    (g) => g.commands.length > 0,
  );

const confirmHigh = (title: string, message: string, label: string) => ({ title, message, label });

export const COMMAND_GROUPS: ReadonlyArray<{ id: string; title: string; commands: ReadonlyArray<CommandSpec> }> = [
  {
    id: "sync",
    title: "Check and sync",
    commands: [
      { name: "ping", label: "Check the connection" },
      { name: "syncNow", label: "Sync now" },
      { name: "checkUpdate", label: "Check for an app update" },
      { name: "resendPending", label: "Resend waiting order results" },
      { name: "reloadAll", label: "Re-read everything" },
      { name: "redownloadMedia", label: "Download ads and voices again" },
    ],
  },
  {
    id: "logs",
    title: "Logs and settings",
    commands: [
      { name: "uploadSettings", label: "Fetch settings" },
      { name: "uploadLogs", label: "Fetch logs" },
      { name: "uploadLog", label: "Upload one day's log" },
    ],
  },
  {
    id: "cleaning",
    title: "Cleaning",
    commands: [
      { name: "clean", label: "Clean pipes", confirm: confirmHigh("Clean the pipes?", "Water runs through the machine now.", "Clean") },
      { name: "resetTrack", label: "Reset track", confirm: confirmHigh("Reset the track?", "Parts inside the machine move now.", "Reset") },
    ],
  },
  {
    id: "door",
    title: "Door and lock",
    commands: [
      { name: "doorOpen", label: "Open door", confirm: confirmHigh("Open the front door?", "The door opens. Do it only when someone is at the machine.", "Open door") },
      { name: "doorClose", label: "Close door", confirm: confirmHigh("Close the front door?", "The door closes. Make sure nothing is in the way.", "Close door") },
      { name: "lock", label: "Lock", confirm: confirmHigh("Lock the machine?", "The machine's lock closes.", "Lock") },
      {
        name: "unlock",
        label: "Unlock",
        confirm: confirmHigh("Unlock the machine?", "The machine's lock opens. Do it only when someone you trust is at the machine.", "Unlock"),
      },
    ],
  },
  {
    id: "water",
    title: "Water",
    commands: [
      { name: "addWater", label: "Add water", confirm: confirmHigh("Add water?", "The machine takes in water now.", "Add water") },
      { name: "empty", label: "Empty the grounds", confirm: confirmHigh("Empty the grounds?", "The machine empties its grounds now.", "Empty") },
    ],
  },
  {
    id: "app",
    title: "App",
    commands: [
      {
        name: "restartApp",
        label: "Restart app",
        confirm: confirmHigh("Restart the app?", "The screen goes blank for up to 30 seconds. Nobody can buy a drink until it is back.", "Restart app"),
      },
      {
        name: "reboot",
        label: "Reboot",
        confirm: confirmHigh("Reboot the machine's tablet?", "It is off for a minute or two. Nobody can buy a drink until it is back.", "Reboot"),
      },
    ],
  },
];

export const SYNC_WHAT = [
  ["all", "Everything"],
  ["menu", "Menu"],
  ["ads", "Ads"],
  ["voices", "Voice prompts"],
  ["payWays", "Payment methods"],
  ["qr", "QR and logo"],
] as const;

export const MEDIA_WHAT = [
  ["all", "Ads and voices"],
  ["ads", "Ads"],
  ["voices", "Voices"],
] as const;

export const LOG_KINDS = [
  ["app", "App log"],
  ["events", "Events"],
  ["orders", "Orders"],
] as const;

export const LOG_DAYS_MAX = 30;

const LABELS = new Map(COMMAND_GROUPS.flatMap((g) => g.commands.map((c) => [c.name as string, c.label])));

const optionLabel = (options: ReadonlyArray<readonly [string, string]>, value: unknown) => options.find(([id]) => id === value)?.[1];

export function commandLabel(command: Pick<RemoteCommand, "name" | "args">): string {
  const label = LABELS.get(command.name) ?? command.name;
  const { args } = command;
  if (command.name === "clean") {
    const times = typeof args.times === "number" ? args.times : 1;
    return `${label} ×${times}${args.grounds === true ? ", and the grounds" : ""}`;
  }
  if (command.name === "uploadLog") {
    return typeof args.date === "string" && args.date ? `${label} for ${args.date}` : `${label} for today`;
  }
  if (command.name === "uploadLogs") {
    const days = typeof args.days === "number" ? args.days : 7;
    const kinds = Array.isArray(args.kinds) ? args.kinds.map((k) => optionLabel(LOG_KINDS, k) ?? String(k)).join(", ") : null;
    return `${label}, last ${days} ${days === 1 ? "day" : "days"}${kinds ? ` (${kinds})` : ""}`;
  }
  if (command.name === "syncNow" || command.name === "redownloadMedia") {
    const options = command.name === "syncNow" ? SYNC_WHAT : MEDIA_WHAT;
    const what = optionLabel(options, args.what);
    return what && args.what !== "all" ? `${label}: ${what}` : label;
  }
  return label;
}

export function sendRefusal(label: string, fieldErrors: Record<string, string> | undefined): string | null {
  const name = fieldErrors?.name;
  if (!name) return null;
  if (name === "Unknown command") {
    return `${label}: the server doesn't know this command for this machine yet. Its app has to report that it has it first. Update the app on the machine, then try again.`;
  }
  if (name.includes("does not have that command")) return `${label}: this machine's app does not have this command.`;
  return `${label}: ${name}`;
}

const REFUSALS: Record<string, string> = {
  busy: "it is making a drink",
  inUse: "a customer is using the screen",
  settings: "the operator screens are open",
  boardOffline: "its board is offline",
  unknown: "its app doesn't know this command",
};

export const COMMAND_STATE_LABEL: Record<RemoteCommand["state"], { text: string; className: string }> = {
  sent: { text: "Waiting", className: "bg-amber-400/10 text-amber-200" },
  running: { text: "Running", className: "bg-amber-400/10 text-amber-200" },
  done: { text: "Done", className: "bg-emerald-400/15 text-emerald-200" },
  failed: { text: "Failed", className: "bg-rose-400/15 text-rose-200" },
  refused: { text: "Refused", className: "bg-rose-400/15 text-rose-200" },
  unknown: { text: "Not supported", className: "bg-secondary text-muted-foreground" },
  expired: { text: "Expired", className: "bg-secondary text-muted-foreground" },
  cancelled: { text: "Cancelled", className: "bg-secondary text-muted-foreground" },
};

export function commandOutcome(command: RemoteCommand): string {
  switch (command.state) {
    case "sent":
      return "Waiting for the machine to pick it up.";
    case "running":
      return "Running on the machine.";
    case "done":
      if (command.name === "restartApp" || command.name === "reboot") {
        return "Done. The machine is going down now. It shows MQTT connected again once it is back.";
      }
      if (command.name === "uploadLogs") {
        return `Done.${command.detail ? ` ${command.detail}.` : ""} The files are under Files, on this machine's page.`;
      }
      return command.detail ? `Done. ${command.detail}` : "Done.";
    case "refused": {
      const why = command.reason ? (REFUSALS[command.reason] ?? command.reason) : null;
      return why ? `The machine said not now: ${why}. Nothing ran.` : "The machine said not now. Nothing ran.";
    }
    case "failed":
      if (command.reason === "publish") return "The machine couldn't be reached. Nothing ran.";
      return command.detail ? `The machine tried, and it failed: ${command.detail}` : "The machine tried, and it failed.";
    case "unknown":
      return "Not supported by this app version. Nothing ran.";
    case "expired":
      return "The machine didn't pick it up within a minute. Nothing ran. Send it again if you still need it.";
    case "cancelled":
      return "Cancelled. Nothing ran.";
  }
}

export const statusIsStale = (ageSeconds: number | null) => ageSeconds === null || ageSeconds > STALE_STATUS_SECONDS;

const yesNo = (v: boolean | null, yes: string, no: string) => (v === null ? null : v ? yes : no);
const degrees = (v: number | null) => (v === null ? null : `${v} °C`);

export function liveRows(status: LiveStatus, formatTime: (epochMs: number) => string): Array<{ label: string; value: string | null }> {
  return [
    { label: "Screen", value: status.step },
    { label: "Making a drink", value: yesNo(status.making, "Yes", "No") },
    { label: "Board", value: yesNo(status.boardOnline, "Online", "Offline") },
    { label: "Hot water", value: degrees(status.hotTemp) },
    { label: "Cold water", value: degrees(status.coldTemp) },
    { label: "Door", value: status.door === null ? null : status.door === "open" ? "Open" : "Closed" },
    { label: "Cup in place", value: yesNo(status.cupPresent, "Yes", "No") },
    { label: "Last drink", value: status.lastDrinkAt === null ? null : formatTime(status.lastDrinkAt) },
    { label: "App version", value: status.appVersion },
    { label: "MQTT", value: yesNo(status.mqtt, "Connected", "Not connected") },
    { label: "Network", value: status.network },
  ];
}
