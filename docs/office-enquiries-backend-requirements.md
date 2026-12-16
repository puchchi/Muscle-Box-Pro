# Corporate and office enquiries: backend handoff

Status: website implementation only, 2026-12-14. **The backend is not implemented or deployed by this change. Deploy and verify it before releasing the corporate form to production.**

The website adds `/office-partnership` and `/office-demo` for corporate offices, coworking spaces
and business parks. The offer is employer-sponsored or employer-subsidised drinks, with a tailored
proposal. No gym deposit, revenue share, installation price or agreement terms are inherited.
Employee allowances, corporate billing and subsidy/redemption enforcement are not part of this enquiry feature.

## Which pages need an endpoint?

| Website surface | Backend requirement |
| --- | --- |
| `/office-partnership` | None. Marketing content, FAQs and machine facts are rendered from this repository; its demo links lead to `/office-demo`. |
| `/office-demo` | `POST /office/enquiries` to submit the workplace form and return a saved-request reference. |
| Admin leads: Corporate enquiries tab | `GET /admin/office-enquiries?limit=100` to read the submitted enquiries. |

There are two new API endpoints, not one endpoint per public page. No content API, demo-slot booking
API, public enquiry lookup or automatic partner creation is needed for the current website.

The frontend integration already exists in
[officeEnquiryApi.ts](../client/src/lib/officeEnquiryApi.ts). Implement these exact paths and JSON
shapes; do not require a frontend route rename or a new API base URL.

## Backend scope

Implement in `mbp-backend`, using the existing onboarding API origin
(`https://api.muscleboxpro.com`) and its established route, CORS, error, storage, mail and admin-session helpers.
Do not extend Supabase: the gym demo and campaign stores are frozen and remain unchanged.

Add these routes to the backend's authoritative onboarding OpenAPI specification in the same change.
This document is the frontend handoff, not a replacement for that specification.

| Method | Route | Access |
| --- | --- | --- |
| POST | `/office/enquiries` | Public, no onboarding token or session required |
| GET | `/admin/office-enquiries?limit=100` | Existing admin session only; no partner/operator access |

Use the existing base API, not the franchise-admin base path. The client uses credentialed JSON
requests through `apiClient`. No new frontend environment variable or CSP origin is needed.

### HTTP and access requirements

- Successful bodies are the JSON objects shown below, without a `data`, `success` or `ok` wrapper.
- Return `Content-Type: application/json` for success and error responses.
- Support CORS preflight for the approved website origins and the required `GET`, `POST` and
  `Content-Type`/existing authentication headers.
- The client sends `credentials: "include"`. For approved origins, use the exact allowed origin and
  `Access-Control-Allow-Credentials: true`, not `Access-Control-Allow-Origin: *`. Include CORS headers
  on errors as well as successes, and `Vary: Origin` when the response varies by origin.
- Public submission works while signed out. A browser carrying a session cookie must also be able
  to submit; the cookie must not turn this route into an authenticated-only endpoint.
- Admin reads use the existing admin authentication and authorization helpers, including the
  established sandbox-session mechanism where applicable. No new public bearer token is needed.

## Submission

The executable frontend contract is [officeEnquiry.ts](../shared/validation/officeEnquiry.ts).
All strings are trimmed. Reject invalid types and return every field problem together.

```json
{
  "name": "Asha Sharma",
  "organisation": "Example Workplace",
  "email": "asha@example.com",
  "phone": "+91 98765 43210",
  "workplaceType": "office",
  "location": "Bengaluru",
  "dailyAttendance": 250,
  "fundingPreference": "subsidised",
  "message": "Hybrid attendance; interested in the options.",
  "source": "office-demo"
}
```

| Field | Rule |
| --- | --- |
| `name` | Required string, 2–120 characters |
| `organisation` | Required string, 2–200 characters |
| `email` | Required valid email, at most 254 characters. Accept personal-domain addresses too. Normalise case for deduplication. |
| `phone` | Required string, 10–30 characters; optional leading `+`, digits, spaces, parentheses and hyphens; at least 10 digits |
| `workplaceType` | Required: `office`, `coworking`, `business_park` |
| `location` | Required string, 2–200 characters |
| `dailyAttendance` | Required integer, 1–1,000,000; typical daily on-site population, not total headcount |
| `fundingPreference` | Required: `sponsored`, `subsidised`, `undecided` |
| `message` | Optional string, at most 2,000 characters; store absent/blank as null |
| `source` | Required literal `office-demo`; validate and stamp the known route source server-side |

Do not coerce JSON types: `"250"` is not a valid `dailyAttendance`, and `null` is not a valid
submission `message`. The frontend sends attendance as a number and sends the optional note as a
string or omits it. Ignore/strip unknown properties rather than persisting arbitrary client data.
Do not default missing workplace or funding choices on the server.

### Successful response

Store durably **before** sending mail. Return JSON with HTTP 202:

```json
{ "reference": "MBP-OF-7E19A263AF", "emailed": true }
```

`reference` is mandatory, unique, stable, and begins `MBP-OF-`. `emailed` describes only the
enquirer's acknowledgement, never the internal lead notification. If acknowledgement delivery fails
after storage, still return 202 with `emailed: false`; the page says the request is saved and not to
resubmit. Log/monitor the mail failure using repository-standard structured logging.

Deduplicate retries from the same normalised email within ten minutes, with a conditional write
that handles concurrent requests. Return the earlier saved reference and **omit** `emailed` on a
duplicate; do not send either email again or claim an email was newly delivered.

| Accepted outcome | HTTP | Response |
| --- | --- | --- |
| Saved; acknowledgement accepted by the email provider | 202 | `{ "reference": "MBP-OF-7E19A263AF", "emailed": true }` |
| Saved; acknowledgement could not be sent | 202 | `{ "reference": "MBP-OF-7E19A263AF", "emailed": false }` |
| Already saved within the deduplication window | 202 | `{ "reference": "MBP-OF-7E19A263AF" }` |

Do not use `emailed: null`, return an empty 202 body, redirect, or return only a success message.
The frontend validates the reference before showing acceptance. `emailed: true` means the provider
accepted the acknowledgement, not that inbox delivery has been verified. Failure of the internal
lead notification does not change the acknowledgement flag or undo an accepted enquiry.

Use bounded per-email and per-source-IP abuse protection consistent with existing public enquiry routes.
An actual rejection with no accepted enquiry must be a non-2xx error, not a fabricated reference.

### Processing and retry behaviour

1. Validate the JSON request and normalise the fields before any storage or mail side effect.
2. Check for an already accepted enquiry under the normalised email in the ten-minute window.
   Return its reference without overwriting its original details or resending mail.
3. Apply abuse limits for new enquiries. Derive the source IP using the existing trusted gateway
   metadata, not an arbitrary client-supplied header or form field.
4. Atomically persist the enquiry and its deduplication claim using the repository's transactional
   or conditional-write pattern. Competing requests must resolve to the winning saved reference.
   A temporary claim without a durable enquiry must never count as acceptance.
5. Only the winning new submission sends the acknowledgement and internal notification. Return
   the corresponding 202 receipt after the acknowledgement attempt.

The deduplication window starts at the accepted enquiry's server timestamp; retries do not extend it.
After the window expires, the same email may submit a new enquiry subject to abuse limits. Within
the window, even a changed payload returns the original receipt. There is no enquiry-edit endpoint
in this scope.

### Errors

Use the existing API envelope (`code`, `message`, optional `fieldErrors`), with public-safe copy.
For example:

```json
{
  "code": "validation",
  "message": "Some details need fixing.",
  "fieldErrors": { "dailyAttendance": "Enter a whole number" }
}
```

Use 400 for validation, 429 with `Retry-After` for an actual rate-limit rejection, and 5xx for storage
failure. Enforce JSON content type, request-size limits and the existing origin allowlist.
Never return provider diagnostics or log form bodies, cookies or credentials.

| Situation | HTTP | Required behaviour |
| --- | --- | --- |
| Invalid JSON, fields or source | 400 | `code: "validation"`; include a flat `fieldErrors` map for field-specific failures. Persist/send nothing. |
| Body exceeds the established request limit | 413 | Public-safe error envelope. Persist/send nothing. |
| Unsupported request content type | 415 | Public-safe error envelope. Persist/send nothing. |
| New submission rejected by abuse limits | 429 | Public-safe message explaining that the user should wait; include `Retry-After`. Persist/send nothing. |
| Storage unavailable before acceptance | 5xx | Public-safe error envelope; no reference or success-shaped body. Send no mail. |
| Mail failure after acceptance | 202 | Saved receipt, as above; never a retry-inducing 5xx. |

Use the existing backend error codes for non-validation failures. The current frontend preserves a
public-safe `message` even when an unfamiliar code falls back to its generic network category.
`fieldErrors` must be `Record<string, string>`, not arrays, a nested validation tree or an
`errors` property. Use the exact submitted field names. Multiple invalid fields should be reported
in one response.

## Storage and emails

Use a persistent AWS store following existing public-enquiry isolation and least-privilege patterns.
Do not put a public enquiry writer in a position to modify partners, signed terms or payment data.

Preserve all structured fields above plus id, reference and server timestamp. The admin index is newest
first; rate/dedup bookkeeping is not part of the list.

Use a deterministic secondary ordering, such as id, when timestamps match. Generate the id,
reference and timestamp on the server. Preserve the contact email for communication; use its
trimmed, case-normalised form for deduplication. Keep enquiries durable rather than attaching their
lifetime to the short-lived rate-limit or deduplication records.

Send an escaped acknowledgement and an internal lead notification using the existing branded email
helpers. Use workplace terminology, include reference and submitted details, and send the internal
copy only to a server-configured recipient. Do not promise free installation, gym profit shares,
response times, functioning employee wallets or an agreed subsidy programme.

## Admin response

Default limit 100; accept positive integer limits up to 200. Return the newest enquiries first:

The query parameter is optional. Reject invalid, fractional, repeated or out-of-range `limit` values
with HTTP 400 and the standard error envelope; do not silently clamp or replace them. This release
does not need search, filters, a cursor or a pagination UI.

```json
{
  "enquiries": [{
    "id": "7e19a263-af00-4000-8000-000000000001",
    "reference": "MBP-OF-7E19A263AF",
    "createdAt": "2026-12-14T10:00:00.000Z",
    "name": "Asha Sharma",
    "organisation": "Example Workplace",
    "email": "asha@example.com",
    "phone": "+91 98765 43210",
    "workplaceType": "office",
    "location": "Bengaluru",
    "dailyAttendance": 250,
    "fundingPreference": "subsidised",
    "message": null,
    "source": "office-demo"
  }],
  "total": 1
}
```

Every listed field is required; only `message` is nullable. Use an ISO 8601 timestamp with timezone.
`total` is the actual collection count when known, otherwise null. Do not report the loaded row count
as the total when the collection is truncated.

Return HTTP 200 for a successful read. With no enquiries, return
`{ "enquiries": [], "total": 0 }` when the count is known, or
`{ "enquiries": [], "total": null }` when it is not. Never return 204, omit `total`, or expose storage
keys/deduplication records as enquiries.

Missing/expired authentication returns HTTP 401; an authenticated non-admin returns HTTP 403.
Both use the standard JSON error envelope and contain no enquiry data. Backend read failures are
non-2xx errors, not an empty success response. Use `Cache-Control: no-store` for admin enquiry
responses so contact details are not stored in shared caches.

This is a separate admin API, like franchise applications: **do not** add an office value to
`GET /admin/leads/{kind}` or change its existing response shapes.

The website's Corporate enquiries tab is lazy-loaded and read-only. “Add partner” opens the existing
`/admin/partners/new` form with type `office`, organisation/email/phone prefilled and the sign-in invite
off by default. All three workplace categories map to the existing `office` account type. Admin
reviews the proposal and account; this does not create an account automatically, start gym agreement
onboarding or mark a conversion. No new partner roles or account-creation API are required.

## Implementation deliverables

The backend handoff is complete only when the backend change includes:

1. Request validation, public submission handler and admin-only list handler.
2. Persistent enquiry storage, a newest-first admin index, concurrency-safe deduplication and
   bounded abuse controls.
3. Branded acknowledgement and internal lead notification wiring, with server-configured
   recipients and structured failure reporting that excludes form bodies and credentials.
4. Infrastructure route/IAM/CORS/environment configuration and authoritative OpenAPI updates.
5. Automated tests covering the acceptance cases below, plus deployed sandbox verification.

Reuse existing backend conventions rather than creating a parallel authentication, email or API
framework. Backend configuration belongs in the backend environment, not frontend public variables.

## Release checks

- Valid enquiries persist and are visible only to admin; invalid payloads persist/send nothing.
- Duplicate/concurrent retries retain one reference and do not duplicate mail.
- Mail failure after storage yields a saved request, not a retry-inducing 500.
- CORS works for approved website/sandbox origins; unapproved origins cannot submit.
- A request still appears after a fresh browser session and Lambda cold start.
- Stored workplace, attendance, funding and message values survive the admin projection.
- Gym demo submission, admin leads and gym invitations remain unchanged.
- Deploy backend first, then test on the configured sandbox API before the website release.
- Submit any live end-to-end test only with an explicitly approved test recipient.

### Required acceptance cases

| Case | Expected result |
| --- | --- |
| Each workplace type and funding preference | Valid combinations persist unchanged and are projected into the admin list. |
| Personal-domain email and valid formatted phone | Accepted; a corporate email domain is not mandatory. |
| Attendance 1 and 1,000,000 | Accepted. Zero, 1,000,001, fractions and numeric strings are rejected. |
| Missing/invalid required fields, wrong source, overlong note | 400 with field problems where applicable; no persistence or mail. |
| Omitted, empty or whitespace-only note | Stored and returned to admin as `message: null`. |
| Two concurrent submissions with the same normalised email | One durable enquiry, one reference and no duplicate emails. |
| Retry after a lost response, within ten minutes | Original reference, omitted `emailed`, no duplicate emails or changes to the stored details. |
| Same email after the deduplication window | New enquiry and reference if permitted by abuse limits. |
| Acknowledgement failure; internal notification failure | Both retain the saved enquiry; only acknowledgement failure sets `emailed: false`. |
| Storage/atomic-write failure | Non-2xx error, no fabricated receipt and no mail for an unsaved enquiry. |
| Signed-out or expired-session admin read | 401 without contact data. |
| Partner/operator admin read | 403 without contact data. |
| Empty list, more than 100 records, equal timestamps | Correct response shape, requested limit, accurate-or-null total and stable newest-first order. |
| Invalid admin limit | 400, without silently changing the supplied value. |
| Approved-origin preflight and error response | Correct credentialed CORS headers; browser can read the JSON response. |
| Unapproved browser origin | Rejected under the existing origin policy; no wildcard credentialed CORS. |

Frontend contract evidence:
[validation tests](../client/src/__tests__/shared/office-enquiry.test.ts),
[API boundary tests](../client/src/__tests__/lib/officeEnquiryApi.test.ts) and
[form tests](../client/src/__tests__/pages/OfficeDemo.test.tsx).
These verify the website contract using mocks; they do not prove a backend is deployed.
