import type { PartnerType } from "@shared/admin/partnerTypes";
import * as z from "zod";
import type { AdminReadResult } from "./adminApi";
import { fetchPartners } from "./partnersApi";
import { fetchAdminFranchiseList } from "./adminFranchiseApi";
import { apiRequest, type ApiMethod } from "./apiClient";
import {
  franchiseNetworkSchema,
  gymFranchiseSchema,
  machineMoveSchema,
  machineOwnerSchema,
  parseOwnership,
  type OwnerMove,
} from "@shared/admin/ownership";
import type { OnboardingError } from "@shared/onboarding/types";

const MALFORMED: OnboardingError = {
  code: "network",
  message: "The server answered in a shape this page does not understand. If you just saved, reload before trying again.",
};

const seg = encodeURIComponent;

async function call<S extends z.ZodTypeAny>(
  schema: S,
  method: ApiMethod,
  path: string,
  body?: unknown,
): Promise<AdminReadResult<z.infer<S>>> {
  const result = await apiRequest<unknown>(method, path, { api: "franchiseAdmin", ...(body === undefined ? {} : { body }) });
  if (!result.ok) return { ok: false, error: result.error, issues: [] };
  const parsed = parseOwnership(schema, result.data);
  if (!parsed.ok) return { ok: false, error: MALFORMED, issues: parsed.issues };
  return { ok: true, data: parsed.data };
}

export const machineOwnerQueryKey = (sn: string) => ["admin", "machine-owner", sn] as const;
export const franchiseNetworkQueryKey = (franchiseId: string) => ["admin", "franchise-network", franchiseId] as const;

export const fetchMachineOwner = (sn: string) => call(machineOwnerSchema, "GET", `/admin/machines/${seg(sn)}/owner`);

export const moveMachine = (sn: string, move: OwnerMove) => call(machineMoveSchema, "PUT", `/admin/machines/${seg(sn)}/owner`, move);

export const setGymFranchise = (gymId: string, franchiseId: string | null, expectedVersion: number) =>
  call(gymFranchiseSchema, "PUT", `/admin/gyms/${seg(gymId)}/franchise`, { franchiseId, expectedVersion });

export const fetchFranchiseNetwork = (franchiseId: string) =>
  call(franchiseNetworkSchema, "GET", `/admin/franchises/${seg(franchiseId)}/network`);

const MAX_PAGES = 10;

export type FranchiseTarget = { franchiseId: string; name: string };
export type PartnerTarget = { partnerId: string; partnerType: PartnerType; name: string; franchiseId: string | null; franchiseName: string | null };
export type OwnerChoices = { franchises: FranchiseTarget[]; partners: PartnerTarget[] };

type Page<T> = AdminReadResult<{ rows: T[]; nextCursor: string | null }>;

async function everyPage<T>(fetchPage: (cursor: string | undefined) => Promise<Page<T>>): Promise<AdminReadResult<T[]>> {
  const out: T[] = [];
  let cursor: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    const result = await fetchPage(cursor);
    if (!result.ok) return result;
    out.push(...result.data.rows);
    if (!result.data.nextCursor) break;
    cursor = result.data.nextCursor;
  }
  return { ok: true, data: out };
}

const byName = <T extends { name: string }>(rows: T[]) => rows.sort((a, b) => a.name.localeCompare(b.name));

async function allFranchises(): Promise<AdminReadResult<(FranchiseTarget & { status: string })[]>> {
  const result = await everyPage(async (cursor) => {
    const page = await fetchAdminFranchiseList({ limit: 200, cursor });
    if (!page.ok) return page;
    return { ok: true, data: { rows: page.data.franchises, nextCursor: page.data.nextCursor } };
  });
  if (!result.ok) return result;
  return {
    ok: true,
    data: byName(
      result.data.map((row) => ({ franchiseId: row.franchiseId, name: row.tradeName || row.legalEntityName || row.franchiseId, status: row.status })),
    ),
  };
}

async function allPartners(): Promise<AdminReadResult<(PartnerTarget & { status: string; machineCount: number })[]>> {
  const result = await everyPage(async (cursor) => {
    const page = await fetchPartners({ pageSize: 200, cursor });
    if (!page.ok) return page;
    return { ok: true, data: { rows: page.data.items, nextCursor: page.data.nextCursor } };
  });
  if (!result.ok) return result;
  return {
    ok: true,
    data: byName(
      result.data
        .filter((row) => row.partnerType !== "franchise")
        .map((row) => ({
          partnerId: row.partnerId,
          partnerType: row.partnerType,
          name: row.name || row.email,
          franchiseId: row.franchise?.franchiseId ?? null,
          franchiseName: row.franchise?.name ?? null,
          status: row.status,
          machineCount: row.machineCount,
        })),
    ),
  };
}

export async function fetchActiveFranchises(): Promise<AdminReadResult<FranchiseTarget[]>> {
  const result = await allFranchises();
  if (!result.ok) return result;
  return { ok: true, data: result.data.filter((f) => f.status === "active").map(({ franchiseId, name }) => ({ franchiseId, name })) };
}

export const OFFBOARDED_LIFECYCLES: ReadonlySet<string> = new Set(["terminated", "machine_recovered", "settled"]);

const RECEIVES_MACHINES = (row: { partnerType: PartnerType; status: string; machineCount: number }) =>
  row.status !== "disabled" && !(row.partnerType === "gym" && row.machineCount >= 1);

export async function fetchPlacementTargets(): Promise<AdminReadResult<PartnerTarget[]>> {
  const result = await allPartners();
  if (!result.ok) return result;
  return {
    ok: true,
    data: result.data.filter(RECEIVES_MACHINES).map(({ status: _status, machineCount: _count, ...target }) => target),
  };
}

export async function fetchOwnerChoices(): Promise<AdminReadResult<OwnerChoices>> {
  const [franchises, partners] = await Promise.all([allFranchises(), allPartners()]);
  if (!franchises.ok) return franchises;
  if (!partners.ok) return partners;
  return {
    ok: true,
    data: {
      franchises: franchises.data.map(({ franchiseId, name }) => ({ franchiseId, name })),
      partners: partners.data.map(({ partnerId, partnerType, name, franchiseId, franchiseName }) => ({ partnerId, partnerType, name, franchiseId, franchiseName })),
    },
  };
}
