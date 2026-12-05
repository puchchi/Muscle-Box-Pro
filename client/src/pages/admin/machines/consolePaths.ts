import type { ViewerRole } from "@shared/admin/viewerSchema";

export const CONSOLE_BASE: Record<ViewerRole, string> = {
  admin: "/admin-machines-dashboard",
  franchise: "/franchise/dashboard/console",
  gym: "/gym/dashboard/console",
  operator: "/operator/console",
};

export const SIGN_IN_PAGE = "/admin-machines-dashboard/sign-in";
export const FORGOT_PASSWORD_PAGE = "/admin-machines-dashboard/forgot-password";

export function consoleHref(role: ViewerRole, path = "/"): string {
  const base = CONSOLE_BASE[role];
  if (path === "/" || path === "") return base;
  return path.startsWith("/?") ? `${base}${path.slice(1)}` : `${base}${path}`;
}
