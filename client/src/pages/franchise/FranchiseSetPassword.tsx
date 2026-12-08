"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthFrame, AuthLabel, authFieldClass, authPrimaryClass } from "@/components/auth/AuthFrame";
import { setFranchisePortalPassword } from "@/lib/franchiseSession";
import { franchisePasswordSchema } from "@shared/franchise/onboarding/schema";
import type { FranchiseOnboardingErrorCode } from "@shared/franchise/onboarding/types";

/**
 * Where a franchise set-password link lands.
 *
 * [GymSetPassword](../gym/GymSetPassword.tsx) is the model. Two of its properties are the whole
 * design and are repeated here because they are easy to undo:
 *
 * **The handle is a path segment, not `?handle=`.** A credential in a query string is archived
 * by every access log it passes and travels in `document.referrer` to anything this page links
 * out to. `Referrer-Policy: no-referrer` scoped to `/franchise/set-password/` in
 * `next.config.mjs` closes the second half of that.
 *
 * **This page signs nobody in.** `POST /franchise/password` sets the password and stops. A link
 * that both set a password *and* opened a session would make the link itself a session, so a
 * forwarded email would hand someone a working portal. Typing the new password once more on the
 * sign-in page is also the only check that it is the password they think they set.
 *
 * The franchisee asked for this link on `/forgot-password` and can ask again, so every refusal
 * below offers that page rather than an email address.
 */

type Problem = { title: string; body: string; askForNew: boolean };

/**
 * Which screen each refusal gets.
 *
 * All three handle codes arrive as **401** and the status alone cannot tell them apart, because a
 * handle *is* the credential on this route. The code is the only thing that distinguishes "ask
 * for a fresh one" from "this is not a link of ours", and those are different instructions.
 *
 * `already_signed` is on this list and does not mean what its name says. `mbp-backend` maps every
 * `conflict()` to that code, and this route raises three: a token row naming no account, a link
 * spent by another tab between the read and the write, and a password refused for an account that
 * has since been changed. All three are "the link is gone, ask for another".
 */
const COPY: Record<FranchiseOnboardingErrorCode, Problem | undefined> = {
  expired_handle: {
    title: "This link has expired",
    body: "Set-password links are short-lived on purpose. Ask for a fresh one and it will be in your inbox in a moment.",
    askForNew: true,
  },
  revoked_handle: {
    title: "This link has already been used",
    body: "Each link works once. If you have already set a password, sign in with it. If you did not, ask for a new link.",
    askForNew: true,
  },
  invalid_handle: {
    title: "We don't recognise this link",
    body: "It may have been broken across two lines by an email client, or copied without its last few characters. Try opening it from the original message, or ask for a new one.",
    askForNew: true,
  },
  already_signed: {
    title: "This link is no longer usable",
    body: "It may have been opened in another tab, or the account it belongs to has changed since it was sent. Ask for a new link and try again.",
    askForNew: true,
  },
  validation: {
    title: "That password can't be used",
    body: "Choose a different one. Your link is still good, so you can try again on this page.",
    askForNew: false,
  },
  network: {
    title: "We couldn't reach us just now",
    body: "Nothing has changed and your link is still good. Check your connection and try again.",
    askForNew: false,
  },
  // The rest belong to the nine-step application's state machine and cannot arise on a route that
  // has one step and no state to be out of sequence with. Listed so that a code added to
  // `FranchiseOnboardingErrorCode` fails the type check here rather than falling through to a
  // screen with no explanation on it.
  wrong_step: undefined,
  frozen: undefined,
  not_approved: undefined,
  declined: undefined,
  not_issuable: undefined,
  content_mismatch: undefined,
  already_claimed: undefined,
  unsupported_document: undefined,
  document_too_large: undefined,
};

const FALLBACK: Problem = {
  title: "We couldn't set your password",
  body: "Something went wrong at our end rather than with your link. Ask for a new link, and if it happens again write to us.",
  askForNew: true,
};

export default function FranchiseSetPassword({ handle }: { handle: string }) {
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

    // Both checks run before the request. The mismatch one has to: the server is sent a single
    // password and cannot tell that two different ones were typed.
    const parsed = franchisePasswordSchema.safeParse(password);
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
      const result = await setFranchisePortalPassword(handle, password);
      if (!result.ok) {
        // A field error from the server belongs on the input, not in the panel. The panel's copy
        // is about the link, and blaming the link for a rejected password sends someone off to
        // ask for a replacement that changes nothing.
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
              Sign in with it and you are back in your franchise portal. This link will not work again.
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
    <AuthFrame title="Set a new password" subtitle="For your MuscleBoxPro franchise portal">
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
