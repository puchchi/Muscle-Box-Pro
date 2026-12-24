import * as z from "zod";

const instant = z.string().nullable();
const orNull = <S extends z.ZodTypeAny>(schema: S) =>
  schema.nullable().optional().transform((v): z.infer<S> | null => v ?? null);
const text = z.string().optional().transform((v) => v ?? "");

export const ALERT_STATES = ["open", "acknowledged", "resolved"] as const;
export type AlertState = (typeof ALERT_STATES)[number];

export const alertSchema = z.object({
  sn: z.string(),
  machineName: text,
  key: z.string().min(1),
  type: text,
  event: text,
  level: z.enum(["I", "W", "E"]),
  state: z.enum(ALERT_STATES),
  text: z.string(),
  count: z.number().int().min(0),
  openedAt: instant,
  lastAt: instant,
  acknowledgedAt: orNull(z.string()),
  acknowledgedBy: orNull(z.string()),
  resolvedAt: orNull(z.string()),
  resolvedBy: orNull(z.string()),
  notifiedAt: orNull(z.string()),
});

export const alertsSchema = z.object({ items: z.array(alertSchema), nextCursor: z.string().nullable() });
export const alertEnvelopeSchema = z.object({ alert: alertSchema });

const scalar = z.union([z.string(), z.number(), z.boolean()]);

export const timelineEventSchema = z.object({
  at: instant,
  level: z.string(),
  type: z.string(),
  event: z.string(),
  fields: z.record(scalar).nullable().optional().transform((v) => v ?? {}),
});

export const timelineSchema = z.object({ items: z.array(timelineEventSchema), nextCursor: z.string().nullable() });

export const settingEntrySchema = z.object({
  value: scalar.nullable(),
  type: z.string(),
  source: z.string(),
});

const snapshotRef = z.object({ takenAt: instant, takenAtMs: z.number(), hash: z.string() });

const snapshotSchema = snapshotRef.extend({
  receivedAt: instant,
  appVersion: z.string(),
  groups: z.record(z.record(settingEntrySchema)),
  device: z.record(z.unknown()).nullable().optional().transform((v) => v ?? {}),
  packages: z
    .array(z.object({ name: z.string(), versionCode: z.number().optional(), enabled: z.boolean().optional() }))
    .nullable()
    .optional()
    .transform((v) => v ?? []),
  logFiles: z
    .array(z.object({ name: z.string(), kind: z.string().optional(), bytes: z.number().optional(), date: z.string().optional() }))
    .nullable()
    .optional()
    .transform((v) => v ?? []),
});

export const settingsSchema = z.object({
  sn: z.string(),
  snapshot: snapshotSchema.nullable(),
  currentHash: z.string().nullable(),
  changedSinceSnapshot: z.boolean().nullable(),
});

export const snapshotListSchema = z.object({
  items: z.array(snapshotRef.extend({ receivedAt: instant, appVersion: z.string() })),
});

export const settingsDiffSchema = z.object({
  from: snapshotRef,
  to: snapshotRef,
  changes: z.array(z.object({ key: z.string(), before: settingEntrySchema.nullable(), after: settingEntrySchema.nullable() })),
});

export const settingsFleetSchema = z.object({
  key: z.string(),
  value: z.string().nullable(),
  machinesWithoutSnapshot: z.number().int().min(0),
  items: z.array(
    z.object({
      sn: z.string(),
      deviceExtNo: text,
      machineName: text,
      takenAt: instant.optional().transform((v) => v ?? null),
      value: scalar.nullable().optional().transform((v) => v ?? null),
      type: orNull(z.string()),
      source: orNull(z.string()),
    }),
  ),
});

export const SYNC_LISTS = ["menu", "ads", "voices", "payWays", "qr"] as const;
export type SyncList = (typeof SYNC_LISTS)[number];
export const SYNC_STATES = ["live", "waiting", "failed", "offline", "unknown"] as const;
export type SyncState = (typeof SYNC_STATES)[number];

const syncState = z.enum(SYNC_STATES).catch("unknown");
const ids = z.array(z.string()).nullable().optional().transform((v) => v ?? []);

const listSyncSchema = z.object({
  status: syncState,
  currentVersion: z.string(),
  reportedVersion: orNull(z.string()),
  loadedAt: orNull(z.string()),
  detail: orNull(z.string()),
  missing: ids,
  playing: ids,
});

export const machineSyncSchema = z.object({
  sn: z.string(),
  machineName: text,
  lastSeen: orNull(z.string()),
  online: z.boolean().optional().transform((v) => v ?? false),
  reportedAt: orNull(z.string()),
  overall: syncState,
  lists: z.object({
    menu: listSyncSchema.optional(),
    ads: listSyncSchema.optional(),
    voices: listSyncSchema.optional(),
    payWays: listSyncSchema.optional(),
    qr: listSyncSchema.optional(),
  }),
});

export const machineSyncEnvelopeSchema = z.object({ machine: machineSyncSchema });
export const fleetSyncSchema = z.object({ items: z.array(machineSyncSchema), counts: z.record(z.number()), adNames: z.record(z.string()).optional() });

const gameCount = z.number().int().min(0);
const gameRate = z.number().nullable();

const gameFigures = z.object({
  shown: gameCount,
  touched: gameCount,
  hidden: gameCount,
  seconds: gameCount,
  touchRate: gameRate,
  hideRate: gameRate,
  avgSeconds: gameRate,
});

export const gameStatsSchema = z.object({
  period: z.enum(["day", "month", "year"]),
  from: z.string(),
  to: z.string(),
  rows: z.array(gameFigures.extend({ period: z.string(), sn: z.string(), deviceExtNo: text, machineName: text, game: z.string() })),
  byHour: z.array(gameFigures.extend({ hour: z.number().int().min(0).max(23), game: z.string() })),
  totals: gameFigures,
});

export type GameStats = z.infer<typeof gameStatsSchema>;
export type GameFigures = z.infer<typeof gameFigures>;

export type Alert = z.infer<typeof alertSchema>;
export type TimelineEvent = z.infer<typeof timelineEventSchema>;
export type SettingEntry = z.infer<typeof settingEntrySchema>;
export type SettingsSnapshot = NonNullable<z.infer<typeof settingsSchema>["snapshot"]>;
export type MachineSettings = z.infer<typeof settingsSchema>;
export type SnapshotRow = z.infer<typeof snapshotListSchema>["items"][number];
export type SettingsDiff = z.infer<typeof settingsDiffSchema>;
export type FleetSetting = z.infer<typeof settingsFleetSchema>;
export type ListSync = z.infer<typeof listSyncSchema>;
export type MachineSync = z.infer<typeof machineSyncSchema>;
export type FleetSync = z.infer<typeof fleetSyncSchema>;
