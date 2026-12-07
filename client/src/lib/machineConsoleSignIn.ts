import { BEARER_SESSION_ALLOWED, IS_PRODUCTION_API, apiRequest, forgetBearerSession, rawApiRequest, rememberBearerSession } from "./apiClient";
import { signOutAsAdmin } from "./adminSession";
import { asFranchiseSession, fetchFranchiseSession } from "./franchiseSession";
import { asGymSession, fetchGymSession } from "./gymSession";
import { asOperatorSession, fetchOperatorSession } from "./operatorSession";
import { forgetPartner, partnerHint, partnerPortals, rememberPartner, type PartnerRole } from "./partnerHint";
import type { ViewerRole } from "@shared/admin/viewerSchema";

// Admins sign in at /admin/login, never here.

// Production has no operator session route yet, and its 403 carries no CORS header, so the browser reports a network error.
export const OPERATOR_ACCOUNTS_LIVE = !IS_PRODUCTION_API;

export type PortalRole = Exclude<ViewerRole, "admin">;

export type SignedInPortal = { role: PortalRole; label: string; session: unknown; expiresAt: string | null };

export type ConsoleSignInError = { code: "wrong" | "throttled" | "network" | "refused"; message: string; retryAfter?: number };

export const CONSOLE_SIGN_IN_ERRORS = {
  wrong: "Incorrect sign-in details. Check your email or operator ID and password.",
  throttled: "Too many attempts. Wait a few minutes and try again.",
  network: "We couldn't reach the server. Check your connection and try again.",
} as const;

type Parsed = SignedInPortal & { token: unknown };

const text = (value: unknown) => (typeof value === "string" ? value : null);

function toPortal(body: unknown, identifier: string): Parsed | null {
  if (typeof body !== "object" || body === null) return null;
  const portal = body as Record<string, unknown>;
  const common = { expiresAt: text(portal.expiresAt), token: portal.sessionToken };
  switch (portal.type) {
    case "partner":
      return { ...common, role: "partner", label: text(portal.partnerDisplayName) ?? "", session: asGymSession(portal, identifier) };
    case "franchise":
      return { ...common, role: "franchise", label: text(portal.franchiseDisplayName) ?? "", session: asFranchiseSession(portal, identifier) };
    case "operator":
      return { ...common, role: "operator", label: text(portal.name) ?? "", session: asOperatorSession(portal, identifier) };
    default:
      return null;
  }
}

// Sandbox only: the bearer slot holds one token, and each partner role has its own.
const TOKENS_KEY = "mbp:sandbox-portal-tokens";

function readTokens(): Partial<Record<PortalRole, string>> {
  try {
    return JSON.parse(sessionStorage.getItem(TOKENS_KEY) ?? "{}") as Partial<Record<PortalRole, string>>;
  } catch {
    return {};
  }
}

function saveTokens(portals: Parsed[]) {
  if (!BEARER_SESSION_ALLOWED) return;
  const tokens = Object.fromEntries(portals.flatMap((p) => (typeof p.token === "string" ? [[p.role, p.token]] : [])));
  try {
    sessionStorage.setItem(TOKENS_KEY, JSON.stringify(tokens));
  } catch {
    // The slot below still holds the one the user lands on.
  }
}

export function selectPortal(role: PortalRole): void {
  rememberBearerSession(readTokens()[role]);
}

const refused = (code: ConsoleSignInError["code"], message: string, retryAfter?: number) => ({
  ok: false as const,
  error: { code, message, ...(retryAfter ? { retryAfter } : {}) },
});

export async function signInToMachineConsole(
  login: string,
  password: string,
): Promise<{ ok: true; portals: SignedInPortal[] } | { ok: false; error: ConsoleSignInError }> {
  const identifier = login.trim();
  const outcome = await rawApiRequest("POST", "/login", { body: { identifier, password } });

  if (outcome.kind === "ok") {
    const portals = (outcome.data as { portals?: unknown } | null)?.portals;
    const parsed = Array.isArray(portals) ? portals.flatMap((p) => toPortal(p, identifier) ?? []) : [];
    if (parsed.length === 0) return refused("network", CONSOLE_SIGN_IN_ERRORS.network);
    saveTokens(parsed);
    return { ok: true, portals: parsed.map(({ token: _token, ...portal }) => portal) };
  }

  if (outcome.kind === "status") {
    if (outcome.status === 429) return refused("throttled", CONSOLE_SIGN_IN_ERRORS.throttled, outcome.retryAfter);
    if (outcome.status === 403) {
      const message = (outcome.body as { message?: unknown } | null)?.message;
      return refused("refused", typeof message === "string" && message ? message : CONSOLE_SIGN_IN_ERRORS.wrong);
    }
    if (outcome.status < 500) return refused("wrong", CONSOLE_SIGN_IN_ERRORS.wrong);
  }
  return refused("network", CONSOLE_SIGN_IN_ERRORS.network);
}

const SESSION_PROBES: { role: PortalRole; fetch: () => Promise<unknown> }[] = [
  { role: "franchise", fetch: fetchFranchiseSession },
  { role: "partner", fetch: fetchGymSession },
  ...(OPERATOR_ACCOUNTS_LIVE ? [{ role: "operator" as const, fetch: fetchOperatorSession }] : []),
];

// The remembered role first, then the order a sign-in would list them.
export async function findSignedInRole(): Promise<{ role: PortalRole; session: unknown } | null> {
  const remembered = partnerHint();
  const probes = [...SESSION_PROBES].sort((a, b) => Number(b.role === remembered) - Number(a.role === remembered));
  const sessions = await Promise.all(probes.map((probe) => probe.fetch().catch(() => null)));
  const at = sessions.findIndex((session) => session != null);
  return at < 0 ? null : { role: probes[at]!.role, session: sessions[at] };
}

// One call ends every partner role; admin has its own.
export async function signOutOfMachineConsole(role: ViewerRole): Promise<void> {
  if (role === "admin") {
    await signOutAsAdmin();
  } else {
    await apiRequest("POST", "/logout");
    forgetPartner();
    try {
      sessionStorage.removeItem(TOKENS_KEY);
    } catch {
      // Nothing stored.
    }
  }
  forgetBearerSession();
}

// Each cookie is valid on its own, so switching is local: no request, just which portal the UI shows.
export function switchPartnerPortal(role: PartnerRole): void {
  selectPortal(role);
  rememberPartner(role, null, Date.now(), partnerPortals());
}

// Every address gets the same 202, so the only failures reachable are a malformed address and no connection.
export async function requestMachineConsolePasswordReset(email: string): Promise<{ ok: boolean; message?: string }> {
  const result = await apiRequest("POST", "/password-reset", { body: { email } });
  if (result.ok) return { ok: true };
  return { ok: false, ...(result.error.code === "validation" && result.error.fieldErrors?.email ? { message: result.error.fieldErrors.email } : {}) };
}
