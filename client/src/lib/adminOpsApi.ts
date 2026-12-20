import type * as z from "zod";
import { apiBaseUrl, machineApiRequest, type ApiMethod } from "./apiClient";
import { queryString, type MachineCall } from "./adminMachineApi";
import { parseWith } from "@shared/admin/machinesSchema";
import type { StatFilters } from "@shared/admin/machines";
import {
  alertEnvelopeSchema,
  alertsSchema,
  fleetSyncSchema,
  gameStatsSchema,
  machineSyncEnvelopeSchema,
  settingsDiffSchema,
  settingsFleetSchema,
  settingsSchema,
  snapshotListSchema,
  timelineSchema,
  type Alert,
  type AlertState,
} from "@shared/admin/opsSchema";

export const machineOpsConfigured = () => apiBaseUrl("machineOps") !== null;

async function call<S extends z.ZodTypeAny>(schema: S, method: ApiMethod, path: string, body?: unknown): Promise<MachineCall<z.infer<S>>> {
  const result = await machineApiRequest<unknown>(method, path, body, "machineOps");
  if (!result.ok) return { ok: false, error: result.error, issues: [] };
  const parsed = parseWith(schema, result.data);
  if (!parsed.ok) {
    return {
      ok: false,
      error: { code: "network", message: "The server answered in a shape this page does not understand. The details are below." },
      issues: parsed.issues,
    };
  }
  return { ok: true, data: parsed.data };
}

const seg = encodeURIComponent;
const machine = (sn: string) => `/machines/${seg(sn)}`;

const ALERTS_PAGE = 50;
const MAX_ALERT_READS = 10;

/** Naming a machine filters after the read, so a page can come back short or empty with a cursor still set. */
export async function fetchAlerts(
  state: AlertState,
  sn: string,
  cursor: string | null,
): Promise<MachineCall<{ items: Alert[]; nextCursor: string | null }>> {
  const items: Alert[] = [];
  let next = cursor;
  for (let reads = 0; reads < MAX_ALERT_READS; reads += 1) {
    const result = await call(alertsSchema, "GET", `/alerts${queryString({ state, sn, limit: ALERTS_PAGE, cursor: next })}`);
    if (!result.ok) return result;
    items.push(...result.data.items);
    next = result.data.nextCursor;
    if (next === null || items.length >= ALERTS_PAGE) break;
  }
  return { ok: true, data: { items, nextCursor: next } };
}

export const acknowledgeAlert = (sn: string, key: string) =>
  call(alertEnvelopeSchema, "POST", `${machine(sn)}/alerts/${seg(key)}/acknowledge`, {});

export const resolveAlert = (sn: string, key: string) => call(alertEnvelopeSchema, "POST", `${machine(sn)}/alerts/${seg(key)}/resolve`, {});

export const fetchTimeline = (sn: string, cursor: string | null) =>
  call(timelineSchema, "GET", `${machine(sn)}/timeline${queryString({ limit: 50, cursor })}`);

export const fetchSettings = (sn: string) => call(settingsSchema, "GET", `${machine(sn)}/settings`);

export const fetchSnapshots = (sn: string) => call(snapshotListSchema, "GET", `${machine(sn)}/settings/snapshots`);

export const fetchSettingsDiff = (sn: string, from?: number, to?: number) =>
  call(settingsDiffSchema, "GET", `${machine(sn)}/settings/diff${queryString({ from, to })}`);

export const fetchSettingsFleet = (key: string, value: string) => call(settingsFleetSchema, "GET", `/settings/fleet${queryString({ key, value })}`);

export const fetchMachineSync = (sn: string) => call(machineSyncEnvelopeSchema, "GET", `${machine(sn)}/sync`);

export const fetchFleetSync = (machineText: string) => call(fleetSyncSchema, "GET", `/sync${queryString({ machine: machineText })}`);

export const fetchGameStats = (filters: StatFilters) =>
  call(
    gameStatsSchema,
    "GET",
    `/games${queryString({
      period: filters.period,
      from: filters.from,
      to: filters.to,
      machine: filters.machine,
      game: filters.game,
      partnerId: filters.partnerId,
      franchiseId: filters.franchiseId,
    })}`,
  );
