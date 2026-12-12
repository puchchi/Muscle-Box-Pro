/**
 * The gym portal's session, behind one seam.
 *
 * Who am I, and spending a set-password link, against the cookie sessions on
 * `api.muscleboxpro.com`. Signing in and out are shared with every other partner and live in
 * [machineConsoleSignIn.ts](./machineConsoleSignIn.ts). Nothing in `pages/gym/` reaches past this file.
 *
 * Supabase Auth was the other half of this seam and is gone. If it ever returns, nothing here
 * may read `user_metadata`: the account holder can write to it, so business state taken from it
 * is a figure the gym can edit.
 *
 * ## The one thing that changes for callers
 *
 * **You cannot ask synchronously whether someone is signed in.** The Supabase session is a
 * JSON blob in `localStorage`, so `hasAccessTokenSync()` could read it during render. The
 * replacement is an `HttpOnly` cookie, which script cannot read *by design* — that is the
 * entire reason for using one. The frontend's CSP carries `'unsafe-inline'` and
 * `'unsafe-eval'` on `script-src`, so an XSS here is materially more likely to be
 * exploitable; a bearer token in `localStorage` is exfiltratable by any script that runs,
 * and an `HttpOnly` cookie is not readable at all. That does not make XSS harmless — a
 * script can still *use* the ambient cookie — but it turns credential theft into session
 * riding, which ends when the session does.
 *
 * So "am I signed in?" becomes a request, and every caller becomes async. That is not a
 * regression to work around with a mirrored non-`HttpOnly` flag cookie: a second copy of the
 * answer is a second thing to keep in sync, it can be stale in exactly the case that
 * matters (a session revoked server-side), and the cost it saves is one cheap GET on a route
 * designed to be called on every page load.
 *
 * ## What a session is allowed to tell us
 *
 * `gymId` and `role` come from the server's own user record, not from a claim inside the
 * cookie, even though we signed the cookie ourselves. A session carries *identity*; business
 * state is read at use time. That is what makes revoking a gym user or changing its role take
 * effect on the next request instead of the next login — and it is the same rule that keeps
 * payout figures out of `user_metadata`, which the account holder can write to (TODO A2).
 *
 * ## The one thing that differs from production, in sandbox only
 *
 * On an `execute-api` host a browser can neither read nor return the session cookie, so login
 * also hands back a `sessionToken` and `rememberBearerSession` keeps it for the life of the
 * tab. That is conditional on the field being present, which is what makes this same code work
 * in production where it is absent — see rule 4 in [apiClient.ts](./apiClient.ts).
 *
 * `gymId` is here to render, never to ask with. `fetchGymPortalSnapshot` takes no gym
 * parameter and must not gain one: the endpoint resolves the gym from the cookie, and a gym
 * identifier travelling from the browser would be an authorisation decision made in the
 * wrong process.
 */

import { apiRequest } from "./apiClient";
import type { OnboardingResult } from "@shared/onboarding/types";
import { partnerTypeSchema, type PartnerType } from "@shared/admin/partnerTypes";

/**
 * Who is signed in.
 *
 * `gymStatus` is the onboarding ladder — a gym that signed but has not paid its deposit is
 * `signed`, not a lapsed lead. Nullable because a body that omits it is a body we render
 * without rather than refuse.
 */
export type GymSession = {
  email: string;
  /** For display and for support calls. Never sent back as a parameter. */
  partnerId: string | null;
  partnerType: PartnerType | null;
  role: string | null;
  gymStatus: string | null;
};

/** The TanStack Query key. Exported so signing in or out can invalidate it. */
export const GYM_SESSION_QUERY_KEY = ["gym-session"] as const;

/**
 * The wire shape of `POST /gym/login` and `GET /gym/session`, before it is trusted.
 *
 * **The server calls the onboarding status `status`, and this module calls it `gymStatus`.**
 * Not a typo to tidy in either direction: `session.status` on this side reads as the status
 * *of the session* — live, expired — which is the one thing it does not mean. The rename
 * happens here, at the boundary, so `GymSession` says which status it is everywhere else.
 *
 * `sessionToken` is sandbox-only and typed `unknown` on purpose: `rememberBearerSession` is
 * the one place that decides whether a value is a usable token, and typing it as
 * `string | undefined` here would invite a call site to send it without asking.
 */
type GymSessionResponse = {
  email?: unknown;
  partnerId?: unknown;
  partnerType?: unknown;
  role?: unknown;
  status?: unknown;
  sessionToken?: unknown;
};

/**
 * Is there a session, and whose?
 *
 * `null` for "not signed in" rather than a thrown error, because that is the ordinary case
 * on the login page and an unauthenticated visitor is not a failure. A genuine failure —
 * the API unreachable — also returns `null`, and the consequence is the same for the
 * caller: send them to sign in. Distinguishing the two would let a network blip render a
 * dashboard shell with no data in it.
 */
export async function fetchGymSession(): Promise<GymSession | null> {
  const result = await apiRequest<GymSessionResponse>("GET", "/partner/session");
  if (!result.ok || typeof result.data?.email !== "string") return null;
  return asGymSession(result.data, result.data.email);
}

/** The four fields we are willing to take from a session body, with the rename explained above. */
export function asGymSession(body: GymSessionResponse | undefined, fallbackEmail: string): GymSession {
  return {
    email: typeof body?.email === "string" ? body.email : fallbackEmail,
    partnerId: typeof body?.partnerId === "string" ? body.partnerId : null,
    partnerType: partnerTypeSchema.safeParse(body?.partnerType).data ?? null,
    role: typeof body?.role === "string" ? body.role : null,
    gymStatus: typeof body?.status === "string" ? body.status : null,
  };
}

/**
 * Set a password against a single-use handle.
 *
 * The same `POST /gym/account` the onboarding wizard's step 5 calls, reached the other way
 * round: there, the handle is the onboarding invite and setting a password is the last thing
 * the gym does before installation; here, the handle is a set-password link for a gym that has
 * forgotten its password. One route, because from the server's side all three are "this handle
 * proves who you are, take a password".
 *
 * **This function does not care which way the handle arrived.** A gym owner asks for one
 * through `POST /password-reset` and the route mails it; an admin can still mint
 * one by hand through `POST /admin/gyms/{gymId}/set-password-link`, which is the path for the
 * cases the self-service route declines. Both land here with the same credential.
 *
 * The errors that matter are the handle's, and they arrive as the codes `apiClient` already
 * maps: `expired_token` for a link that sat too long, `revoked_token` for one already used —
 * single-use means the second attempt fails, which happens for real when a gym clicks a
 * bookmarked link. `validation` carries `fieldErrors.password`.
 */
export async function setPortalPassword(
  handle: string,
  password: string,
): Promise<OnboardingResult<void>> {
  const result = await apiRequest<unknown>("POST", "/partner/account", { handle, body: { password } });
  if (!result.ok) return result;
  // The body is deliberately ignored. A reset has no onboarding state to fold in and no
  // session to return — the gym signs in afterwards like anyone else, which is also the
  // check that the new password is the one they think they typed.
  return { ok: true, data: undefined };
}
