"use client";

import type { ReactNode } from "react";
import { LogOut } from "lucide-react";

export function AccountAvatar({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="grid h-7 w-7 flex-shrink-0 place-items-center rounded-full bg-brand-gradient text-xs font-bold text-white"
    >
      {name.trim().charAt(0).toUpperCase() || "?"}
    </span>
  );
}

export function AccountChip({ name, role, testId = "account-chip" }: { name: string; role?: string | null; testId?: string }) {
  return (
    <span className="flex min-w-0 items-center gap-2.5 py-1 pl-1 pr-1">
      <AccountAvatar name={name} />
      <span className="hidden min-w-0 sm:block" data-testid={testId}>
        <span className="block max-w-[200px] truncate text-sm font-medium leading-tight text-foreground" title={name}>
          {name}
        </span>
        {role && <span className="block text-xs leading-tight text-muted-foreground">{role}</span>}
      </span>
    </span>
  );
}

export function SignOutButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-border bg-secondary/50 px-3.5 text-sm font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:h-11"
      data-testid="button-signout"
    >
      <LogOut className="h-4 w-4" aria-hidden />
      Sign out
    </button>
  );
}

export function ShellTopBar({
  onSignOut,
  name,
  role,
  nameTestId,
  leading,
  crumb,
  className = "",
}: {
  onSignOut: () => void;
  name?: string;
  role?: string | null;
  nameTestId?: string;
  leading?: ReactNode;
  crumb?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur ${className}`}>
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 lg:hidden">{leading}</div>
        {crumb && <div className="hidden min-w-0 lg:block">{crumb}</div>}
        <div className="ml-auto flex min-w-0 items-center gap-3">
          {name && <AccountChip name={name} role={role} testId={nameTestId} />}
          <SignOutButton onClick={onSignOut} />
        </div>
      </div>
    </div>
  );
}
