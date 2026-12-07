"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Building2, ChevronRight, Eye, EyeOff, MailCheck, Store } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  findSignedInRole,
  requestMachineConsolePasswordReset,
  selectPortal,
  signInToMachineConsole,
  signOutOfMachineConsole,
  type PortalRole,
  type SignedInPortal,
} from "@/lib/machineConsoleSignIn";
import { queryClient } from "@/lib/queryClient";
import { partnerPortals, rememberPartner, type PartnerRole } from "@/lib/partnerHint";
import { FRANCHISE_SESSION_QUERY_KEY } from "@/lib/franchiseSession";
import { GYM_SESSION_QUERY_KEY } from "@/lib/gymSession";
import { OPERATOR_ID_PATTERN } from "@shared/admin/operatorsSchema";
import { forgetVerifiedViewer, resolveViewer } from "../admin/machines/viewer";
import { FORGOT_PASSWORD_PAGE, SIGN_IN_PAGE, signedInHome } from "../admin/machines/consolePaths";
import { FormNotice } from "@/components/auth/FormNotice";

const looksLikeEmail = (v: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v);
const looksLikeSignIn = (v: string) => (v.includes("@") ? looksLikeEmail(v) : OPERATOR_ID_PATTERN.test(v.toLowerCase()));
const fieldClass =
  "bg-secondary/50 border-border text-foreground placeholder:text-muted-foreground focus-visible:border-ring focus-visible:bg-background focus-visible:ring-[3px] focus-visible:ring-ring/15 transition-colors h-11 rounded-xl";
const primaryClass =
  "w-full h-11 bg-primary-fill text-primary-foreground font-bold text-sm hover:bg-primary-fill/90 transition-colors rounded-xl cursor-pointer shadow-md shadow-primary/20";

function Frame({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <main className="theme-console flex min-h-screen flex-col items-center justify-center bg-secondary/40 px-4 py-12 sm:px-6">
      <div className="hero-rise w-full max-w-md">
        <Link href="/" className="mb-8 block rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <img src="/assets/logo.png" alt="MuscleBoxPro home" className="mx-auto h-10 w-auto" />
        </Link>
        <div className="rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8">
          <h1 className="mb-1 font-display text-2xl font-black uppercase tracking-tight text-foreground">{title}</h1>
          <p className="mb-8 text-sm text-muted-foreground">{subtitle}</p>
          {children}
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/" className="font-semibold text-foreground hover:text-primary-ink">
            Back to website
          </Link>
          <span aria-hidden="true"> · </span>
          <a href="mailto:contact@muscleboxpro.com" className="hover:text-foreground">
            contact@muscleboxpro.com
          </a>
        </p>
      </div>
    </main>
  );
}

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-semibold text-foreground">
      {children}
    </label>
  );
}

function FieldMessage({ id, message }: { id: string; message: string | null }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-sm font-medium text-destructive" role="alert">
      {message}
    </p>
  );
}

function PasswordField({
  value,
  onChange,
  invalid,
  describedBy,
}: {
  value: string;
  onChange: (value: string) => void;
  invalid: boolean;
  describedBy?: string;
}) {
  const [shown, setShown] = useState(false);
  return (
    <div className="relative">
      <Input
        id="console-password"
        name="password"
        type={shown ? "text" : "password"}
        autoComplete="current-password"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        className={`${fieldClass} pr-12`}
        data-testid="input-password"
      />
      <button
        type="button"
        onClick={() => setShown((v) => !v)}
        aria-label={shown ? "Hide password" : "Show password"}
        aria-pressed={shown}
        className="absolute right-0 top-0 grid h-11 w-11 cursor-pointer place-items-center rounded-xl text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        data-testid="button-toggle-password"
      >
        {shown ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}

function Alert({ title, body, testId }: { title: string; body: string; testId: string }) {
  return (
    <FormNotice title={title} testId={testId}>
      {body}
    </FormNotice>
  );
}

const SESSION_KEYS: Partial<Record<PortalRole, readonly string[]>> = {
  franchise: FRANCHISE_SESSION_QUERY_KEY,
  partner: GYM_SESSION_QUERY_KEY,
};

const isPartner = (role: PortalRole): role is PartnerRole => role === "partner" || role === "franchise";

const ROLE_TITLE: Record<PartnerRole, string> = { partner: "Partner", franchise: "Franchise" };

const ROLE_ICON = { partner: Building2, franchise: Store } as const;

const countdown = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;

// The dashboard reads this key instead of asking again, so whoever leaves here owes it the session.
function cacheSession(role: PortalRole, session: unknown) {
  const key = SESSION_KEYS[role];
  if (key && session != null) queryClient.setQueryData(key, session);
}

export function SignIn() {
  const router = useRouter();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ login?: string; password?: string }>({});
  const [notice, setNotice] = useState<{ title: string; body: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [retryIn, setRetryIn] = useState(0);
  const [choices, setChoices] = useState<SignedInPortal[] | null>(null);

  useEffect(() => {
    if (retryIn <= 0) return;
    const timer = setTimeout(() => {
      setRetryIn(retryIn - 1);
      if (retryIn === 1) setNotice(null);
    }, 1000);
    return () => clearTimeout(timer);
  }, [retryIn]);

  useEffect(() => {
    let cancelled = false;
    findSignedInRole().then((found) => {
      if (cancelled) return;
      if (!found) return;
      cacheSession(found.role, found.session);
      if (isPartner(found.role)) {
        rememberPartner(found.role, (found.session as { expiresAt?: string | null } | null)?.expiresAt, Date.now(), partnerPortals());
      }
      router.replace(signedInHome(found.role));
    });
    return () => {
      cancelled = true;
    };
  }, [router]);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const found = {
      ...(looksLikeSignIn(login.trim()) ? {} : { login: "Enter your email, or an operator ID like op_mbp_01." }),
      ...(password ? {} : { password: "Enter your password." }),
    };
    setErrors(found);
    setNotice(null);
    if (Object.keys(found).length > 0) return;
    setBusy(true);
    const result = await signInToMachineConsole(login.trim(), password);
    if (!result.ok) {
      setBusy(false);
      setNotice({ title: "Sign in failed", body: result.error.message });
      if (result.error.code === "throttled") setRetryIn(result.error.retryAfter ?? 0);
      return;
    }
    for (const portal of result.portals) cacheSession(portal.role, portal.session);
    if (result.portals.length > 1) {
      setBusy(false);
      setChoices(result.portals);
      return;
    }
    await enter(result.portals[0]!, result.portals);
  }

  async function enter(portal: SignedInPortal, all: SignedInPortal[]) {
    setBusy(true);
    selectPortal(portal.role);
    forgetVerifiedViewer();
    if (portal.role === "operator" && !(await resolveViewer())) {
      await signOutOfMachineConsole(portal.role);
      setBusy(false);
      setChoices(null);
      setNotice({
        title: "Machine access isn't on for this account yet",
        body: "Your sign-in details are right. Ask the person who added you to switch it on.",
      });
      return;
    }
    if (isPartner(portal.role)) rememberPartner(portal.role, portal.expiresAt, Date.now(), all.map((p) => p.role).filter(isPartner));
    router.push(signedInHome(portal.role));
  }

  async function useDifferentAccount() {
    setBusy(true);
    await signOutOfMachineConsole("partner");
    setBusy(false);
    setChoices(null);
    setPassword("");
  }

  if (choices) {
    return (
      <Frame title="Choose where to go" subtitle="This email opens more than one account. You can switch from the top of any page.">
        <div className="space-y-3" role="group" aria-label="Accounts">
          {choices.filter((portal): portal is SignedInPortal & { role: PartnerRole } => isPartner(portal.role)).map((portal, index) => {
            const Icon = ROLE_ICON[portal.role];
            return (
              <button
                key={portal.role}
                type="button"
                disabled={busy}
                autoFocus={index === 0}
                onClick={() => void enter(portal, choices)}
                className="flex min-h-16 w-full cursor-pointer items-center gap-3 rounded-xl border border-border bg-secondary/50 px-4 py-3 text-left transition-colors hover:border-primary hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60"
                data-testid={`choose-${portal.role}`}
              >
                <span aria-hidden="true" className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-lg bg-background text-primary-ink">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">{ROLE_TITLE[portal.role]}</span>
                  <span className="block truncate text-sm font-semibold text-foreground">{portal.label || ROLE_TITLE[portal.role]}</span>
                </span>
                <ChevronRight className="h-4 w-4 flex-shrink-0 text-muted-foreground" aria-hidden="true" />
              </button>
            );
          })}
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() => void useDifferentAccount()}
          className="mt-5 min-h-11 cursor-pointer text-sm font-semibold text-primary-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60"
          data-testid="button-different-account"
        >
          Use a different account
        </button>
      </Frame>
    );
  }

  return (
    <Frame title="Sign in" subtitle="For gym partners, franchise owners and operators.">
      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div>
          <Label htmlFor="console-login">Email or operator ID</Label>
          <Input
            id="console-login"
            name="username"
            type="text"
            autoFocus
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={login}
            onChange={(event) => setLogin(event.target.value)}
            aria-invalid={Boolean(errors.login)}
            aria-describedby={errors.login ? "console-login-error" : undefined}
            className={fieldClass}
            data-testid="input-login"
          />
          <FieldMessage id="console-login-error" message={errors.login ?? null} />
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <label htmlFor="console-password" className="text-sm font-semibold text-foreground">
              Password
            </label>
            <Link
              href={FORGOT_PASSWORD_PAGE}
              className="inline-flex min-h-11 items-center text-sm font-medium text-primary-ink hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring pointer-fine:min-h-0"
            >
              Forgot password?
            </Link>
          </div>
          <PasswordField
            value={password}
            onChange={setPassword}
            invalid={Boolean(errors.password)}
            describedBy={errors.password ? "console-password-error" : undefined}
          />
          <FieldMessage id="console-password-error" message={errors.password ?? null} />
        </div>
        {notice && <Alert title={notice.title} body={notice.body} testId="login-notice" />}
        <Button type="submit" disabled={busy || retryIn > 0} aria-busy={busy} className={primaryClass} data-testid="button-login">
          {retryIn > 0 ? `Try again in ${countdown(retryIn)}` : busy ? "Signing in..." : "Sign in"}
        </Button>
      </form>
    </Frame>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setNotice(null);
    if (!looksLikeEmail(email.trim())) return setError("Enter the email you sign in with.");
    setError(null);
    setBusy(true);
    const result = await requestMachineConsolePasswordReset(email.trim());
    setBusy(false);
    if (!result.ok) return setNotice(result.message ?? "We couldn't reach the server. Check your connection and try again.");
    setSent(true);
  }

  return (
    <Frame title="Forgot password" subtitle="We email you a link to choose a new one.">
      {sent ? (
        <>
          <div className="rounded-2xl border border-border bg-secondary/50 p-5" role="status" data-testid="reset-requested">
            <p className="text-sm font-bold text-foreground flex items-center gap-2">
              <MailCheck className="h-4 w-4 text-primary-ink" />
              Request received
            </p>
            <p className="text-sm text-foreground leading-relaxed mt-3">
              If that address has an account, a link is on its way. An address with both a gym and a franchise account gets one email for each. Each link works once and expires in an hour. Check your spam folder if it doesn't arrive.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSent(false)}
            className="mt-4 min-h-11 cursor-pointer text-sm font-semibold text-primary-ink hover:underline"
            data-testid="button-try-again"
          >
            Try a different address
          </button>
        </>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5">
          <div>
            <Label htmlFor="operator-reset-email">Email</Label>
            <Input
              id="operator-reset-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "operator-reset-email-error" : undefined}
              className={fieldClass}
              data-testid="input-email"
            />
            <FieldMessage id="operator-reset-email-error" message={error} />
          </div>
          {notice && <Alert title="That didn't go through" body={notice} testId="reset-notice" />}
          <Button type="submit" disabled={busy} className={primaryClass} data-testid="button-send-reset">
            {busy ? "Sending..." : "Send link"}
          </Button>
        </form>
      )}
      <p className="text-muted-foreground text-sm leading-relaxed mt-6" data-testid="reset-help-note">
        Don't have an email on your account? Reach out to contact@muscleboxpro.com.
      </p>
      <p className="text-muted-foreground text-sm text-center mt-6">
        <Link href={SIGN_IN_PAGE} className="inline-flex min-h-11 items-center font-semibold text-primary-ink hover:underline">
          Back to sign in
        </Link>
      </p>
    </Frame>
  );
}
