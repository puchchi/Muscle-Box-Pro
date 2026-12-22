# /admin/inbox

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/inbox`.

Purpose (source header): inferred from route title "/admin/inbox"; review component body. Page source: `client/src/pages/admin/AdminInbox.tsx`. Permission: route wrapper and component guard; see evidence. Roles: admin (view-as wrappers require separate review).

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | Inbox | admin-inbox-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInbox.tsx:110` |
| p | not explicit | admin-inbox-subtitle | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInbox.tsx:116` |
| Button | Refresh | button-refresh-inbox | onClick={() => void load()} | disabled={loading} | root JSX | `client/src/pages/admin/AdminInbox.tsx:124` |
| ErrorPanel | not explicit | admin-inbox-error | none | problem | root JSX | `client/src/pages/admin/AdminInbox.tsx:138` |
| p | The mailbox is empty. | admin-inbox-empty | none | inbox !== null && messages.length === 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:148` |
| ul | not explicit | inbox-list | none | messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:155` |
| button | not explicit | {`inbox-row-${summary.uid}`} | onClick={() => void open(summary.uid)} | messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:161` |
| span | Replied | {`inbox-answered-${summary.uid}`} | none | (summary.answered \|\| answered.has(summary.uid)); messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:186` |
| div | not explicit | inbox-nothing-selected | none | selected === null; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:201` |
| ErrorPanel | not explicit | inbox-open-error | none | openProblem; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:213` |
| p | Fetching the message… | inbox-opening | none | opening !== null && current === null; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:222` |
| Card | {current.message.subject \|\| "No subject"} | card-message | none | current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:229` |
| Button | Reply | button-open-reply | onClick={() => setComposing(true)} | !composing; current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:234` |
| Fields | not explicit | none | none | current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:246` |
| Field | From | message-from | none | current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:247` |
| Field | To | message-to | none | current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:248` |
| Field | Cc | message-cc | none | current.message.cc.length > 0; current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:250` |
| Field | Received | message-date | none | current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:252` |
| ViewTab | Formatted | tab-html | onClick={() => setView("html")} | current.message.html !== null; current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:262` |
| ViewTab | Plain text | tab-text | onClick={() => setView("text")} | current.message.html !== null; current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:265` |
| MessageHtml | not explicit | message-html | none | current.message.html !== null && view === "html" (true branch); current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:275` |
| pre | not explicit | message-text | none | current.message.html !== null && view === "html" (false branch); current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:277` |
| AdminReplyComposer | not explicit | none | onSent={(uid) => setAnswered((prev) => new Set(prev).add(uid))}; onClose={() => setComposing(false)} | composing; current; messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:288` |
| Notice | Opening a message here does not mark it read in the mailbox, and sending a reply does not flag the original as answered. Nothing this panel does writes to the mailbox, apart from saving a copy of a sent reply to the Sent folder. | inbox-note | none | messages.length > 0 | root JSX | `client/src/pages/admin/AdminInbox.tsx:308` |
| button | not explicit | {testId} | onClick={onClick} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminInbox.tsx:349` |
| section | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:39` |
| h2 | not explicit | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:53` |
| dd | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:112` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:142` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:167` |
| ul | not explicit | {issuesTestId} | none | issues.length > 0 | dependency candidate | `client/src/pages/admin/AdminUi.tsx:176` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:192` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:226` |
| div | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:252` |
| Metric | {label} | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:310` |
| div | not explicit | {`${testId}-unavailable`} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:311` |
| p | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:325` |
| button | not explicit | {testId} | onClick={onClick} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:360` |
| button | not explicit | {`sort-${sortKey}`} | onClick={() => onSort(sortKey)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:420` |
| span | not explicit | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminUi.tsx:462` |
| Card | Reply sent | card-reply-sent | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:165` |
| SuccessPanel | not explicit | reply-sent-panel | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:167` |
| Notice | The reply was sent but a copy could not be saved to the mailbox Sent folder. Anyone reading this mailbox in a mail client will not see it there. | reply-not-filed | none | !sent.filedToSent | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:179` |
| p | not explicit | reply-message-id | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:184` |
| Button | Done | button-close-composer | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:187` |
| Card | Reply | card-reply | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:201` |
| Button | Cancel | button-cancel-reply | onClick={onClose} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:206` |
| ErrorPanel | not explicit | reply-error | none | problem | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:219` |
| Labelled | To | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:227` |
| Input | not explicit | input-reply-to | onChange={(event) => setTo(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:228` |
| Labelled | Cc (optional) | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:236` |
| Input | not explicit | input-reply-cc | onChange={(event) => setCc(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:237` |
| Labelled | Subject | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:245` |
| Input | not explicit | input-reply-subject | onChange={(event) => setSubject(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:246` |
| Labelled | Template | none | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:254` |
| select | not explicit | select-reply-template | onChange={(event) => setTemplateKey(event.target.value)} | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:255` |
| Labelled | Message | none | none | template === null (true branch) | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:271` |
| Textarea | not explicit | input-reply-body | onChange={(event) => setBody(event.target.value)} | template === null (true branch) | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:276` |
| Labelled | {field.label} | none | none | template === null (false branch) | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:287` |
| Textarea | not explicit | {`input-reply-${field.key}`} | onChange={(event) => setValue(field.key, event.target.value)} | field.kind === "text" (true branch); template === null (false branch) | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:293` |
| Input | not explicit | {`input-reply-${field.key}`} | onChange={(event) => setValue(field.key, event.target.value)} | field.kind === "text" (false branch); template === null (false branch) | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:301` |
| Button | not explicit | button-preview-reply | onClick={() => void handlePreview()} | disabled={busy !== null} | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:313` |
| Button | not explicit | button-send-reply | onClick={() => void handleSend()} | disabled={!fresh \|\| busy !== null} | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:323` |
| p | not explicit | reply-send-hint | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:332` |
| Notice | This preview is of an earlier draft. Press Preview again to see the current one. | preview-stale | none | !fresh; preview | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:342` |
| p | not explicit | preview-subject | none | preview | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:349` |
| MessageHtml | not explicit | preview-html | none | preview | dependency candidate | `client/src/pages/admin/AdminReplyComposer.tsx:357` |
| div | not explicit | {`${testId}-images-blocked`} | none | hasRemoteContent(html) | dependency candidate | `client/src/pages/admin/AdminMessageHtml.tsx:82` |
| iframe | Message body | {testId} | none | no inline condition; inspect component guard | dependency candidate | `client/src/pages/admin/AdminMessageHtml.tsx:93` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |
| fetchInbox | GET | /admin/mail/inbox${suffix} | `client/src/pages/admin/AdminInbox.tsx:67` | `client/src/lib/adminMailApi.ts:47` |
| fetchMailMessage | GET | /admin/mail/messages/${encodeURIComponent(String(uid))} | `client/src/pages/admin/AdminInbox.tsx:90` | `client/src/lib/adminMailApi.ts:65` |
| fetchViewer | GET | /me | `client/src/pages/admin/machines/viewer.tsx:42` (dependency candidate) | `client/src/lib/adminMachineApi.ts:126` |
| previewReply | POST | /admin/mail/preview | `client/src/pages/admin/AdminReplyComposer.tsx:136` (dependency candidate) | `client/src/lib/adminMailApi.ts:82` |
| sendReply | POST | /admin/mail/reply | `client/src/pages/admin/AdminReplyComposer.tsx:152` (dependency candidate) | `client/src/lib/adminMailApi.ts:105` |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |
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
<!-- /dashboard-workflow-audit:generated -->
