# /admin/login

## Reviewed admin sign-in

`client/src/pages/admin/AdminLogin.tsx`. Heading `admin-login-heading` "MuscleBoxPro admin"
(`:98`).

| Widget | Test ID | Behavior/condition |
| --- | --- | --- |
| Email / password | `input-email`, `input-password` | `:120` |
| Submit | `button-login` | "Sign in", "Signing in…" while pending (`:167`) |
| Error | `admin-login-error` | `:152` |

Steps: enter email and password, press "Sign in". The page returns to the `?next=`
path when one is given (`:4`). An already signed-in admin is redirected.

APIs: `GET /admin/me`, `POST /admin/login` (`client/src/lib/adminSession.ts`).
Related: [Overview](admin.md).

<!-- dashboard-workflow-audit:generated -->
## Source inventory

Route: `/admin/login`.

Purpose (source header): inferred from route title "/admin/login"; review component body. Page source: `client/src/pages/admin/AdminLogin.tsx`. Permission: route wrapper and component guard; see evidence. Roles: unauthenticated admin sign-in.

### Widgets and actions

Exact JSX attributes/handlers; dynamic expressions are patterns. Dependency candidates include unused exports; resolve render branches before recording a tutorial. Shared primitive controls require their own review.

| Widget | Label/title | data-testid/testId | Actions/handler attributes | Visibility/disabled | Origin | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| h1 | MuscleBoxPro admin | admin-login-heading | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLogin.tsx:96` |
| Form | not explicit | none | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLogin.tsx:105` |
| form | not explicit | none | onSubmit={form.handleSubmit(onSubmit)} | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLogin.tsx:106` |
| Input | not explicit | input-email | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLogin.tsx:114` |
| Input | not explicit | input-password | none | no inline condition; inspect component guard | root JSX | `client/src/pages/admin/AdminLogin.tsx:135` |
| div | not explicit | admin-login-error | none | notice | root JSX | `client/src/pages/admin/AdminLogin.tsx:150` |
| Button | not explicit | button-login | none | disabled={isSubmitting} | root JSX | `client/src/pages/admin/AdminLogin.tsx:159` |

### API calls and callback bindings

| Operation | Method | Endpoint expression | Caller | Definition |
| --- | --- | --- | --- | --- |

### Related page links

| Kind | Target expression | Evidence |
| --- | --- | --- |
| router.replace | nextPage() | `client/src/pages/admin/AdminLogin.tsx:67` |
| router.push | nextPage() | `client/src/pages/admin/AdminLogin.tsx:86` |
| router.replace | loginHref() | `client/src/pages/admin/useAdminGuard.ts:68` |

Related inventories (inferred from root link prefixes/shared source; verify dynamic targets): none resolved; inspect expressions above.

### Permission and role checks

| Expression | Evidence |
| --- | --- |
| loginSchema = z.object({ email: z.string().email("A valid email is required"), // `min(1)`, not `min(6)`. This is a login, so the password already exists and its rules // were enforced when it was set; a length check here can only refuse to submit a // credential that would have worked, and it tells an admin their own password is wrong // when the real answer is that this form disagreed with the seeder. password: z.string().min(1, "Password is required"), }) | `client/src/pages/admin/AdminLogin.tsx:41` |

### Read dependencies

- `client/src/pages/admin/AdminLogin.tsx`
- `client/src/pages/admin/useAdminGuard.ts`
<!-- /dashboard-workflow-audit:generated -->
