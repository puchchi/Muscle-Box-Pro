# /admin/login

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/login`.

Purpose (source header): inferred from route title "/admin/login"; review component body. Page source: `client/src/pages/admin/AdminLogin.tsx`. Permission: route wrapper and component guard; see evidence. Roles: unauthenticated admin sign-in.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | MuscleBoxPro admin | admin-login-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLogin.tsx:94` |
| Form | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLogin.tsx:103` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLogin.tsx:104` |
| Input | not explicit | input-email | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLogin.tsx:112` |
| Input | not explicit | input-password | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLogin.tsx:133` |
| div | not explicit | admin-login-error | none | notice | root JSX | `client/src/pages/admin/AdminLogin.tsx:148` |
| Button | not explicit | button-login | none | disabled={isSubmitting} | root JSX | `client/src/pages/admin/AdminLogin.tsx:157` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | "/admin" | `client/src/pages/admin/AdminLogin.tsx:65` |
| router.push | "/admin" | `client/src/pages/admin/AdminLogin.tsx:84` |
| router.replace | "/admin/login" | `client/src/pages/admin/useAdminGuard.ts:57` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): [admin](admin.md).

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| loginSchema = z.object({ email: z.string().email("A valid email is required"), // `min(1)`, not `min(6)`. This is a login, so the password already exists and its rules // were enforced when it was set; a length check here can only refuse to submit a // credential that would have worked, and it tells an admin their own password is wrong // when the real answer is that this form disagreed with the seeder. password: z.string().min(1, "Password is required"), }) | `client/src/pages/admin/AdminLogin.tsx:41` |

### Read dependencies

- `client/src/pages/admin/AdminLogin.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
<!-- /dashboard-workflow-audit:generated -->
