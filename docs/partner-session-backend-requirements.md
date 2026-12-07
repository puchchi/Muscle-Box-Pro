# Partner sessions that last 30 days: backend requirements

Frontend contract for the "stay signed in" change of `dashboard-changes-2026-12.md`. Written 2026-12-06.

## What the frontend does

After a gym or franchise owner signs in, the site remembers it locally (`mbp:partner` in
`localStorage`, a hint and never a credential). The nav bar then says **Dashboard** with a menu that
holds **Sign out**, instead of **Login**. The hint lasts 30 days or until the session's `expiresAt`,
whichever is sooner, and the nav checks the session once in the background and drops the hint if the
server no longer knows it.

## What the backend has to change

The hint is only as long as the session. Today a gym or franchise session is 12 hours and does not
refresh, so "30 days" is really 12 hours until this is done.

- Gym and franchise sessions: cookie `Max-Age` and token expiry of 30 days (`mbp_partner`,
  `mbp_franchise`). Admin and operator sessions stay as they are.
- Return `expiresAt` (ISO) from `GET /gym/session` and the gym portal in `POST /login`, as the franchise routes
  already do, so the frontend hint can follow it exactly.
- Optional, better security: a sliding window, so each authenticated request pushes the expiry out
  and an unused session lapses after 30 days. Without it a session ends 30 days after sign-in
  whatever the activity.
- `POST /logout` must still end gym and franchise sessions on the server (revoke
  the token or its session row), because a 30-day credential that sign-out only hides in the browser
  is worth stealing.
- Password reset and set-password should revoke existing sessions for that user.
