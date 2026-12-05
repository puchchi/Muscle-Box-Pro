export type PartnerRole = "gym" | "franchise";

const KEY = "mbp:partner";
export const PARTNER_HINT_DAYS = 30;

type Hint = { role: PartnerRole; until: number };

function store(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

// A hint only, never a credential: the session itself is an HttpOnly cookie script cannot read.
// It lets the nav say "Dashboard" without asking the server on every page.
export function rememberPartner(role: PartnerRole, sessionEndsAt?: string | null, now = Date.now()): void {
  const cap = now + PARTNER_HINT_DAYS * 86_400_000;
  const ends = sessionEndsAt ? Date.parse(sessionEndsAt) : NaN;
  const until = Number.isFinite(ends) && ends > now ? Math.min(ends, cap) : cap;
  try {
    store()?.setItem(KEY, JSON.stringify({ role, until } satisfies Hint));
  } catch {
    // Storage can be full or blocked; the nav then just keeps saying Login.
  }
}

export function partnerHint(now = Date.now()): PartnerRole | null {
  try {
    const raw = store()?.getItem(KEY);
    if (!raw) return null;
    const hint = JSON.parse(raw) as Partial<Hint>;
    if ((hint.role === "gym" || hint.role === "franchise") && typeof hint.until === "number" && hint.until > now) return hint.role;
  } catch {
    // Fall through to forgetting it.
  }
  forgetPartner();
  return null;
}

export function forgetPartner(): void {
  try {
    store()?.removeItem(KEY);
  } catch {
    // Nothing to forget.
  }
}
