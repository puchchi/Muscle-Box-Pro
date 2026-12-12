"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthFrame, AuthLabel, authFieldClass, authPrimaryClass } from "@/components/auth/AuthFrame";
import { setPortalPassword } from "@/lib/gymSession";
import { portalPasswordSchema } from "@shared/onboarding/schema";
import type { OnboardingErrorCode } from "@shared/onboarding/types";

/**
 * Where a set-password link lands, whether the gym asked for it on the forgot-password page or
 * someone at MuscleBoxPro minted it with `POST /admin/gyms/{gymId}/set-password-link`. Both are
 * the same single-use handle, and this page spends it. A refusal sends the gym back to
 * `/forgot-password` for a fresh one.
 *
 * **The handle is in the path, not a query string, and the reason is logging.** A credential
 * in `?handle=` is archived by every access log and analytics beacon it passes through, and
 * `document.referrer` carries the query string to anything this page links out to. The path
 * segment plus `Referrer-Policy: no-referrer` scoped to `/partner/set-password/` in
 * `next.config.mjs` is the same treatment the onboarding link gets, for the same reason.
 *
 * **This page does not sign anyone in.** `POST /gym/account` sets the password and stops; the
 * gym then signs in through the normal form. That is deliberate — a link that both sets a
 * password *and* opens a session would mean the link is itself a session, and a forwarded
 * email would hand someone a logged-in portal. Making them type the new password once more is
 * also the only check that it is the password they think they set.
 */

type Problem = { title: string; body: string; askForNew: boolean };

const COPY: Record<OnboardingErrorCode, Problem | undefined> = {
  expired_token: {
    title: "This link has expired",
    body: "Set-password links are short-lived on purpose. Ask for a fresh one and it will be in your inbox in a moment.",
    askForNew: true,
  },
  revoked_token: {
    title: "This link has already been used",
    body: "Each link works once. If you've set a password, sign in with it. If you didn't set one, ask for a new link.",
    askForNew: true,
  },
  invalid_token: {
    title: "We don't recognise this link",
    body: "It may have been broken across two lines by an email client, or copied without its last few characters. Try opening it from the original message, or ask for a new one.",
    askForNew: true,
  },
  network: {
    title: "We couldn't reach us just now",
    body: "Nothing has changed and your link is still good. Check your connection and try again.",
    askForNew: false,
  },
  // The remaining codes belong to the onboarding wizard's step machine and cannot arise on
  // this route, which has one step and no state to be out of sequence with. They are listed
  // so that adding a code to `OnboardingErrorCode` fails the type check here rather than
  // falling through to a screen with no explanation on it.
  frozen: undefined,
  wrong_step: undefined,
  already_signed: undefined,
  content_mismatch: undefined,
  validation: undefined,
  otp_invalid: undefined,
};

const FALLBACK: Problem = {
  title: "We couldn't set your password",
  body: "Something went wrong at our end rather than with your link. Ask for a new link, and if it happens again email us.",
  askForNew: true,
};

export default function GymSetPassword({ handle }: { handle: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDone, setIsDone] = useState(false);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFieldError(null);
    setProblem(null);

    // Both checks run before the request. The mismatch one has to: the server sees a single
    // password and cannot tell that the gym typed two different ones.
    const parsed = portalPasswordSchema.safeParse(password);
    if (!parsed.success) {
      setFieldError(parsed.error.issues[0]?.message ?? "That password can't be used.");
      return;
    }
    if (password !== confirm) {
      setFieldError("Those two passwords don't match. Type the same one in both boxes.");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await setPortalPassword(handle, password);
      if (!result.ok) {
        // A field error from the server belongs on the input, not in the panel — the panel's
        // copy is all about the link, and blaming the link for a rejected password would
        // send a gym owner off to ask for a replacement that changes nothing.
        const serverField = result.error.fieldErrors?.password;
        if (serverField) {
          setFieldError(serverField);
          return;
        }
        setProblem(COPY[result.error.code] ?? FALLBACK);
        return;
      }
      setIsDone(true);
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isDone) {
    return (
      <AuthFrame title="Password set" subtitle="You can sign in with it now.">
        <div data-testid="set-password-done">
          <div className="rounded-2xl border border-border bg-secondary/50 p-5" role="status">
            <p className="flex items-center gap-2 text-sm font-bold text-foreground">
              <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-primary-ink" aria-hidden="true" />
              Your password is set
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Sign in with it and you're back in your portal. This link won't work again.
            </p>
          </div>
          <Button type="button" onClick={() => router.push("/login")} className={`${authPrimaryClass} mt-6`} data-testid="button-go-to-login">
            Sign in
          </Button>
        </div>
      </AuthFrame>
    );
  }

  return (
    <AuthFrame title="Set a new password" subtitle="For your MuscleBoxPro partner portal">
      {problem && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-border bg-secondary/50 px-4 py-3" data-testid="set-password-problem" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0 text-destructive" aria-hidden="true" />
          <div className="min-w-0 text-sm leading-relaxed">
            <p className="font-semibold text-foreground">{problem.title}</p>
            <p className="mt-0.5 text-muted-foreground">{problem.body}</p>
            {problem.askForNew && (
              <Link href="/forgot-password" className="mt-2 inline-flex font-semibold text-primary-ink hover:underline" data-testid="link-ask-for-new">
                Send me a new link
              </Link>
            )}
          </div>
        </div>
      )}

      <form onSubmit={onSubmit} noValidate className="space-y-5">
        <div>
          <AuthLabel htmlFor="new-password">New password</AuthLabel>
          <Input
            id="new-password"
            type="password"
            autoComplete="new-password"
            placeholder="At least 8 characters"
            className={authFieldClass}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            data-testid="input-new-password"
          />
        </div>
        <div>
          <AuthLabel htmlFor="confirm-password">Type it again</AuthLabel>
          <Input
            id="confirm-password"
            type="password"
            autoComplete="new-password"
            className={authFieldClass}
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            data-testid="input-confirm-password"
          />
        </div>
        {fieldError && (
          <p className="text-sm font-medium text-destructive" role="alert" data-testid="password-error">
            {fieldError}
          </p>
        )}
        <Button type="submit" disabled={isSubmitting} aria-busy={isSubmitting} className={authPrimaryClass} data-testid="button-set-password">
          {isSubmitting ? "Setting your password..." : "Set password"}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm">
        <Link href="/login" className="inline-flex min-h-11 items-center font-semibold text-primary-ink hover:underline">
          Back to sign in
        </Link>
      </p>
    </AuthFrame>
  );
}
