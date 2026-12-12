import type { ViewerRole } from "@shared/admin/viewerSchema";

export const VIEW_AS_HEADER = "X-View-As-Partner";

export type ViewAs = { partnerId: string; name: string; role: ViewerRole; base: string };

// One view at a time, set by the view-as frame and nothing else.
let current: ViewAs | null = null;

export function setViewAs(next: ViewAs | null): void {
  current = next;
}

export const currentViewAs = (): ViewAs | null => current;

export const viewAsHeaders = (): Record<string, string> => (current ? { [VIEW_AS_HEADER]: current.partnerId } : {});

export const viewAsBase = (role: ViewerRole): string | null => (current && current.role === role ? current.base : null);

export const viewAsReadOnlyMessage = (): string => `You are viewing as ${current?.name || "a partner"}. Nothing can be changed here.`;

export const isViewAsReadOnly = (body: unknown): boolean =>
  typeof body === "object" && body !== null && (body as { code?: unknown }).code === "view_as_read_only";
