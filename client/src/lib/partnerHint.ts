import { partnerTypeSchema, type PartnerType } from "@shared/admin/partnerTypes";

export type PartnerRole = "partner" | "franchise";

const KEY = "mbp:partner";
export const PARTNER_HINT_DAYS = 30;

type Hint = { role: PartnerRole; until: number; portals?: PartnerRole[]; partnerType?: PartnerType };

const isPartnerRole = (value: unknown): value is PartnerRole => value === "partner" || value === "franchise";

function store(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

// A hint only, never a credential: the session itself is an HttpOnly cookie script cannot read.
// It lets the nav say "Dashboard" without asking the server on every page.
// `portals` is every partner role the last sign-in opened, kept only when there is more than one to switch between.
// `partnerType` lets the next sign-in land an office or mall straight in its console; left out, the one already remembered stays.
export function rememberPartner(
  role: PartnerRole,
  sessionEndsAt?: string | null,
  now = Date.now(),
  portals: PartnerRole[] = [],
  partnerType?: PartnerType | null,
): void {
  const type = partnerType === undefined ? partnerTypeHint(now) : partnerType;
  const cap = now + PARTNER_HINT_DAYS * 86_400_000;
  const ends = sessionEndsAt ? Date.parse(sessionEndsAt) : NaN;
  const until = Number.isFinite(ends) && ends > now ? Math.min(ends, cap) : cap;
  try {
    store()?.setItem(KEY, JSON.stringify({ role, until, ...(portals.length > 1 ? { portals } : {}), ...(type ? { partnerType: type } : {}) } satisfies Hint));
  } catch {
    // Storage can be full or blocked; the nav then just keeps saying Login.
  }
}

export function partnerHint(now = Date.now()): PartnerRole | null {
  try {
    const raw = store()?.getItem(KEY);
    if (!raw) return null;
    const hint = JSON.parse(raw) as Partial<Hint>;
    if (isPartnerRole(hint.role) && typeof hint.until === "number" && hint.until > now) return hint.role;
  } catch {
    // Fall through to forgetting it.
  }
  forgetPartner();
  return null;
}

export function partnerTypeHint(now = Date.now()): PartnerType | null {
  if (!partnerHint(now)) return null;
  try {
    const hint = JSON.parse(store()?.getItem(KEY) ?? "{}") as Partial<Hint>;
    return partnerTypeSchema.safeParse(hint.partnerType).data ?? null;
  } catch {
    return null;
  }
}

export function partnerPortals(now = Date.now()): PartnerRole[] {
  if (!partnerHint(now)) return [];
  try {
    const hint = JSON.parse(store()?.getItem(KEY) ?? "{}") as Partial<Hint>;
    return Array.isArray(hint.portals) ? hint.portals.filter(isPartnerRole) : [];
  } catch {
    return [];
  }
}

export function forgetPartner(): void {
  try {
    store()?.removeItem(KEY);
  } catch {
    // Nothing to forget.
  }
}
