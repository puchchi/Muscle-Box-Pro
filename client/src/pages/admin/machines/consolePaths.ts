import { viewAsBase } from "@/lib/viewAs";
import { partnerTypeHint } from "@/lib/partnerHint";
import { hasOnboarding } from "@shared/admin/partnerTypes";
import type { ViewerRole } from "@shared/admin/viewerSchema";

export const CONSOLE_BASE: Record<ViewerRole, string> = {
  admin: "/admin",
  franchise: "/franchise/dashboard/console",
  partner: "/partner/dashboard/console",
  operator: "/operator/console",
};

export const SIGN_IN_PAGE = "/login";
export const ADMIN_SIGN_IN_PAGE = "/admin/login";

export const signInPageFor = (role: ViewerRole): string => (role === "admin" ? ADMIN_SIGN_IN_PAGE : SIGN_IN_PAGE);
export const FORGOT_PASSWORD_PAGE = "/forgot-password";

export function consoleHref(role: ViewerRole, path = "/"): string {
  const base = viewAsBase(role) ?? CONSOLE_BASE[role];
  const root = role === "admin" ? `${base}/machines` : base;
  if (path === "/" || path === "") return root;
  return path.startsWith("/?") ? `${root}${path.slice(1)}` : `${base}${path}`;
}

export function signedInHome(role: ViewerRole): string {
  if (role === "admin") return "/admin";
  if (role === "franchise") return "/franchise/dashboard";
  if (role === "partner") {
    const type = partnerTypeHint();
    return type && !hasOnboarding(type) ? CONSOLE_BASE.partner : "/partner/dashboard";
  }
  return consoleHref(role);
}
