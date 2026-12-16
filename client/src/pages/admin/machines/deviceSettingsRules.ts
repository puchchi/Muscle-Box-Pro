export const SETTING_GROUP_ORDER = ["ops", "dev", "ui", "settings", "other"] as const;

export const SETTING_GROUP_LABEL: Record<string, string> = {
  ops: "Operations",
  dev: "Device",
  ui: "Screen",
  settings: "Settings",
  other: "Other",
};

export const groupLabel = (id: string) => SETTING_GROUP_LABEL[id] ?? id;

export const orderedGroups = <T,>(groups: Record<string, T>): Array<[string, T]> => {
  const known = SETTING_GROUP_ORDER.filter((id) => id in groups).map((id): [string, T] => [id, groups[id]!]);
  const rest = Object.keys(groups)
    .filter((id) => !(SETTING_GROUP_ORDER as readonly string[]).includes(id))
    .sort()
    .map((id): [string, T] => [id, groups[id]!]);
  return [...known, ...rest];
};

export const showValue = (value: string | number | boolean | null): string =>
  value === null ? "empty" : typeof value === "boolean" ? (value ? "true" : "false") : String(value);

export const DEVICE_FACT_LABEL: Record<string, string> = {
  model: "Model",
  android: "Android",
  rom: "ROM",
  romKnown: "ROM recognised",
  wifiMac: "Wi-Fi address",
  ethMac: "Ethernet address",
  hostname: "Host name",
  ipTail: "IP address (end)",
  storageFreeMb: "Free storage (MB)",
  uptimeSeconds: "Uptime",
  timezone: "Time zone",
  bootReason: "Last boot reason",
};

export function formatUptime(seconds: number): string {
  const days = Math.floor(seconds / 86_400);
  const hours = Math.floor((seconds % 86_400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return days > 0 ? `${days} d ${hours} h` : hours > 0 ? `${hours} h ${minutes} min` : `${minutes} min`;
}

export function deviceRows(device: Record<string, unknown>): Array<{ label: string; value: string }> {
  return Object.entries(device)
    .filter(([key, value]) => key !== "innohiProbe" && value !== null && value !== undefined && value !== "")
    .map(([key, value]) => ({
      label: DEVICE_FACT_LABEL[key] ?? key,
      value: key === "uptimeSeconds" && typeof value === "number" ? formatUptime(value) : typeof value === "object" ? JSON.stringify(value) : String(value),
    }));
}
