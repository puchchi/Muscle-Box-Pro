# /admin/inbox

## Reviewed inbox

`client/src/pages/admin/AdminInbox.tsx` with composer `client/src/pages/admin/AdminReplyComposer.tsx` and HTML viewer `client/src/pages/admin/AdminMessageHtml.tsx`.

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Heading / refresh | `admin-inbox-heading`, `button-refresh-inbox` | `:137` |
| List | `inbox-list`, `inbox-row-<uid>`, `inbox-answered-<uid>` ("Replied") | `:176` |
| Empty selection / opening | `inbox-nothing-selected`, `inbox-opening` | `:211` |
| Message | `card-message`, `message-from`, `message-to`, `message-cc`, `message-date` | `:239` |
| Format tabs | `tab-html` "Formatted", `tab-text` "Plain text" | Sandboxed frame; remote images blocked with `message-html-images-blocked` (`:270`) |
| Reply | `button-open-reply` | Opens composer `card-reply` (`:246`) |
| Note | `inbox-note` | `:319` |

Reply steps:

1. Press "Reply". The card says "Sent as <address>"; check `input-reply-to`,
   `input-reply-cc`, `input-reply-subject` (`:251`).
2. Pick `select-reply-template` or "Write it myself"; fill `input-reply-body` or the
   template's `input-reply-<fieldKey>` fields (`:278`).
3. `button-preview-reply` ("Preview", "Rendering…", "Previewed").
   `button-send-reply` stays disabled until the preview matches the draft;
   `preview-stale` flags edits (`:346`).
4. After sending: `card-reply-sent`, `reply-sent-panel`, possibly `reply-not-filed`,
   then `button-close-composer` "Done" (`:209`).

Unsaved work (`:14`): opening another message, leaving the page or
`button-cancel-reply` with a changed draft asks "You have unsaved changes. Discard
them?". Opening another message and cancelling are blocked while sending.

APIs: `GET /admin/mail/inbox`, `GET /admin/mail/messages/:uid`,
`POST /admin/mail/preview`, `POST /admin/mail/reply`. Never send or show real mail in
a video.
Related: [Enquiries](admin-leads.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/inbox`.

Purpose (source header): inferred from route title "/admin/inbox"; review component body. Page source: `client/src/pages/admin/AdminInbox.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Inbox | admin-inbox-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInbox.tsx:118` |
| p | not explicit | admin-inbox-subtitle | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInbox.tsx:124` |
| Button | Refresh | button-refresh-inbox | onClick={() => void load()} | disabled={loading} | root JSX | `client/src/pages/admin/AdminInbox.tsx:132` |
| ErrorPanel | not explicit | admin-inbox-error | none | problem | root JSX | `client/src/pages/admin/AdminInbox.tsx:146` |
| p | The mailbox is empty. | admin-inbox-empty | none | inbox !== null && messages.length === 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:156` |
| ul | not explicit | inbox-list | none | messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:163` |
| button | not explicit | {`inbox-row-${summary.uid}`} | onClick={() => void open(summary.uid)} | messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:169` |
| span | Replied | {`inbox-answered-${summary.uid}`} | none | (summary.answered \|\| answered.has(summary.uid)); messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:194` |
| div | not explicit | inbox-nothing-selected | none | selected === null; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:209` |
| ErrorPanel | not explicit | inbox-open-error | none | openProblem; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:221` |
| p | Fetching the message… | inbox-opening | none | opening !== null && current === null; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:230` |
| Card | {current.message.subject \|\| "No subject"} | card-message | none | current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:237` |
| Button | Reply | button-open-reply | onClick={() => setComposing(true)} | !composing; current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:242` |
| Fields | not explicit | none | none | current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:254` |
| Field | From | message-from | none | current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:255` |
| Field | To | message-to | none | current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:256` |
| Field | Cc | message-cc | none | current.message.cc.length > 0; current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:258` |
| Field | Received | message-date | none | current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:260` |
| ViewTab | Formatted | tab-html | onClick={() => setView("html")} | current.message.html !== null; current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:270` |
| ViewTab | Plain text | tab-text | onClick={() => setView("text")} | current.message.html !== null; current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:273` |
| MessageHtml | not explicit | message-html | none | current.message.html !== null && view === "html" (true branch); current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:283` |
| pre | not explicit | message-text | none | current.message.html !== null && view === "html" (false branch); current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:285` |
| AdminReplyComposer | not explicit | none | onSent={(uid) => setAnswered((prev) => new Set(prev).add(uid))}; onDraftChange={onDraftChange}; onClose={() => { if (!draft.sending && confirmLeave()) setComposing(false); }} | composing; current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:296` |
| Notice | Opening a message here does not mark it read in the mailbox, and sending a reply does not flag the original as answered. Nothing this panel does writes to the mailbox, apart from saving a copy of a sent reply to the Sent folder. | inbox-note | none | messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:319` |
| button | not explicit | {testId} | onClick={onClick} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInbox.tsx:360` |
| section | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:39` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:53` |
| dd | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:112` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:142` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:169` |
| ul | not explicit | {issuesTestId} | none | issues.length > 0 | dependency candidate | `client/src/pages/admin/AdminUi.tsx:178` |
| button | Try again | {`${testId}-retry`} | onClick={onRetry} | onRetry | dependency candidate | `client/src/pages/admin/AdminUi.tsx:187` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:204` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:238` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:264` |
| Metric | {label} | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:322` |
| div | not explicit | {`${testId}-unavailable`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:323` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:337` |
| button | not explicit | {testId} | onClick={onClick} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:372` |
| button | not explicit | {`sort-${sortKey}`} | onClick={() => onSort(sortKey)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:432` |
| span | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:474` |
| Card | Reply sent | card-reply-sent | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:183` |
| SuccessPanel | not explicit | reply-sent-panel | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:185` |
| Notice | The reply was sent but a copy could not be saved to the mailbox Sent folder. Anyone reading this mailbox in a mail client will not see it there. | reply-not-filed | none | !sent.filedToSent | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:197` |
| p | not explicit | reply-message-id | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:202` |
| Button | Done | button-close-composer | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:205` |
| Card | Reply | card-reply | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:219` |
| Button | Cancel | button-cancel-reply | onClick={onClose} | disabled={sending} | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:224` |
| ErrorPanel | not explicit | reply-error | none | problem | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:238` |
| Labelled | To | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:246` |
| Input | not explicit | input-reply-to | onChange={(event) => setTo(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:247` |
| Labelled | Cc (optional) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:255` |
| Input | not explicit | input-reply-cc | onChange={(event) => setCc(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:256` |
| Labelled | Subject | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:264` |
| Input | not explicit | input-reply-subject | onChange={(event) => setSubject(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:265` |
| Labelled | Template | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:273` |
| select | not explicit | select-reply-template | onChange={(event) => setTemplateKey(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:274` |
| Labelled | Message | none | none | template === null (true branch) | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:290` |
| Textarea | not explicit | input-reply-body | onChange={(event) => setBody(event.target.value)} | template === null (true branch) | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:295` |
| Labelled | {field.label} | none | none | template === null (false branch) | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:306` |
| Textarea | not explicit | {`input-reply-${field.key}`} | onChange={(event) => setValue(field.key, event.target.value)} | field.kind === "text" (true branch); template === null (false branch) | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:312` |
| Input | not explicit | {`input-reply-${field.key}`} | onChange={(event) => setValue(field.key, event.target.value)} | field.kind === "text" (false branch); template === null (false branch) | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:320` |
| Button | not explicit | button-preview-reply | onClick={() => void handlePreview()} | disabled={busy !== null} | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:332` |
| Button | not explicit | button-send-reply | onClick={() => void handleSend()} | disabled={!fresh \|\| busy !== null} | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:342` |
| p | not explicit | reply-send-hint | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:351` |
| Notice | This preview is of an earlier draft. Press Preview again to see the current one. | preview-stale | none | !fresh; preview | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:361` |
| p | not explicit | preview-subject | none | preview | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:368` |
| MessageHtml | not explicit | preview-html | none | preview | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:376` |
| div | not explicit | {`${testId}-images-blocked`} | none | hasRemoteContent(html) | dependency candidate | `client/src/pages/admin/AdminMessageHtml.tsx:82` |
| iframe | Message body | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMessageHtml.tsx:93` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchInbox | GET | /admin/mail/inbox${suffix} | `client/src/pages/admin/AdminInbox.tsx:72` | `client/src/lib/adminMailApi.ts:47` |
| fetchMailMessage | GET | /admin/mail/messages/${encodeURIComponent(String(uid))} | `client/src/pages/admin/AdminInbox.tsx:98` | `client/src/lib/adminMailApi.ts:65` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| previewReply | POST | /admin/mail/preview | `client/src/pages/admin/AdminReplyComposer.tsx:154` (dependency candidate) | `client/src/lib/adminMailApi.ts:82` |
| sendReply | POST | /admin/mail/reply | `client/src/pages/admin/AdminReplyComposer.tsx:170` (dependency candidate) | `client/src/lib/adminMailApi.ts:105` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |
| router.replace | window.location.pathname.startsWith(CONSOLE_BASE.admin) ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE | `client/src/pages/admin/machines/viewer.tsx:59` |
| router.push | `/admin/partners/${encodeURIComponent(viewing.partnerId)}` | `client/src/pages/admin/machines/viewer.tsx:75` |
| router.replace | signInPageFor(viewer.role) | `client/src/pages/admin/machines/viewer.tsx:82` |
| consoleHref | role | `client/src/pages/admin/machines/consolePaths.ts:33` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |

### Read dependencies

- `client/src/pages/admin/AdminInbox.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
- `client/src/pages/admin/AdminShell.tsx`
- `client/src/pages/admin/adminFormat.ts`
- `client/src/pages/admin/machines/consoleHost.ts`
- `client/src/pages/admin/machines/viewer.tsx`
- `client/src/pages/admin/machines/consolePaths.ts`
- `client/src/pages/admin/AdminUi.tsx`
- `client/src/pages/admin/AdminReplyComposer.tsx`
- `client/src/pages/admin/AdminMessageHtml.tsx`
- `client/src/pages/admin/pageState.ts`
<!-- /dashboard-workflow-audit:generated -->
