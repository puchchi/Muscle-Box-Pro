"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeftRight, ChevronDown, ChevronRight, LogOut, UserRound } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { switchPartnerPortal } from "@/lib/machineConsoleSignIn";
import { partnerPortals, type PartnerRole } from "@/lib/partnerHint";
import { signedInHome } from "./machines/consolePaths";
import { forgetVerifiedViewer } from "./machines/viewer";

const PORTAL_NAME: Record<PartnerRole, string> = { partner: "Partner", franchise: "Franchise" };

export function Crumb({ group, label, href }: { group: string; label: string; href?: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm" data-testid="shell-crumb">
      {href ? (
        <Link
          href={href}
          className="rounded-md text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:py-2.5"
          data-testid="shell-crumb-group"
        >
          {group}
        </Link>
      ) : (
        <span className="text-muted-foreground">{group}</span>
      )}
      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden />
      <span className="truncate font-medium text-foreground" aria-current="page">
        {label}
      </span>
    </nav>
  );
}

export function ShellLogo() {
  return <img src="/assets/logo.png" alt="MuscleBoxPro home" className="h-8 w-auto brightness-0 invert" />;
}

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

const MENU_ITEM =
  "min-h-10 cursor-pointer gap-2.5 rounded-lg px-3 text-foreground focus:bg-secondary focus:text-foreground [&>svg]:text-muted-foreground focus:[&>svg]:text-foreground pointer-coarse:min-h-11";

export type AccountMenuOptions = { accountHref?: string; email?: string | null; note?: string };

export function AccountMenu({
  name,
  role,
  nameTestId,
  email,
  accountHref,
  note,
  onSignOut,
}: AccountMenuOptions & { name: string; role?: string | null; nameTestId?: string; onSignOut: () => void }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={`Account menu for ${name}`}
          className="flex min-h-9 cursor-pointer items-center gap-1 rounded-xl px-1.5 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[state=open]:bg-secondary pointer-coarse:min-h-11"
          data-testid="button-account-menu"
        >
          <AccountChip name={name} role={role} testId={nameTestId} />
          <ChevronDown className="h-4 w-4 text-muted-foreground" aria-hidden />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="dark theme-console w-64 rounded-xl border-border bg-card p-1.5 text-foreground shadow-xl shadow-black/40">
        <DropdownMenuLabel className="px-3 py-2 font-normal">
          <span className="block truncate text-sm font-semibold text-foreground">{name}</span>
          {email && <span className="block truncate text-xs text-muted-foreground">{email}</span>}
          {role && <span className="block text-xs text-muted-foreground">{role}</span>}
          {note && (
            <span className="mt-1 block text-xs text-muted-foreground" data-testid="account-note">
              {note}
            </span>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {accountHref && (
          <DropdownMenuItem asChild className={MENU_ITEM}>
            <Link href={accountHref} data-testid="menu-account">
              <UserRound aria-hidden />
              Account details
            </Link>
          </DropdownMenuItem>
        )}
        <DropdownMenuItem onSelect={onSignOut} className={MENU_ITEM} data-testid="button-signout">
          <LogOut aria-hidden />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// Only for an email that opened both a gym and a franchise account; every other visitor sees nothing.
export function SwitchPortalButton({ current }: { current: PartnerRole }) {
  const [other, setOther] = useState<PartnerRole | null>(null);

  useEffect(() => {
    setOther(partnerPortals().find((role) => role !== current) ?? null);
  }, [current]);

  return other && <SwitchTo role={other} />;
}

function SwitchTo({ role }: { role: PartnerRole }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        switchPartnerPortal(role);
        forgetVerifiedViewer();
        router.push(signedInHome(role));
      }}
      aria-label={`Switch to ${PORTAL_NAME[role]}`}
      className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring pointer-coarse:h-11"
      data-testid="button-switch-portal"
    >
      <ArrowLeftRight className="h-4 w-4" aria-hidden />
      <span className="hidden sm:inline">Switch to {PORTAL_NAME[role]}</span>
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
  current,
  accountMenu,
  className = "",
}: {
  onSignOut: () => void;
  name?: string;
  role?: string | null;
  nameTestId?: string;
  leading?: ReactNode;
  crumb?: ReactNode;
  current?: PartnerRole;
  accountMenu?: AccountMenuOptions;
  className?: string;
}) {
  return (
    <div className={`sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur ${className}`}>
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 px-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2 lg:hidden">{leading}</div>
        {crumb && <div className="hidden min-w-0 lg:block">{crumb}</div>}
        <div className="ml-auto flex min-w-0 items-center gap-3">
          {current && <SwitchPortalButton current={current} />}
          {accountMenu && name ? (
            <AccountMenu name={name} role={role} nameTestId={nameTestId} onSignOut={onSignOut} {...accountMenu} />
          ) : (
            <>
              {name && <AccountChip name={name} role={role} testId={nameTestId} />}
              <SignOutButton onClick={onSignOut} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
