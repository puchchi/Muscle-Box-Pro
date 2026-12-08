import { describe, expect, it, vi } from "vitest";
import { render, renderHook, screen, waitFor } from "@testing-library/react";
import type { MachineViewer } from "@shared/admin/viewerSchema";

const api = vi.hoisted(() => ({ fetchOwnerChoices: vi.fn() }));
vi.mock("@/lib/adminOwnershipApi", () => ({ fetchOwnerChoices: api.fetchOwnerChoices }));
vi.mock("next/link", () => ({ default: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a> }));

import { OwnerSelectFilters, useOwnerChoices } from "@/pages/admin/machines/ownerBits";
import { ViewerProvider } from "@/pages/admin/machines/viewer";
import { adminViewer } from "@shared/admin/viewerSchema";

const partnerViewer: MachineViewer = { ...adminViewer("Acme HQ", "p@x.in"), role: "partner" };
const wrap = (viewer: MachineViewer) => ({ children }: { children: React.ReactNode }) => <ViewerProvider value={viewer}>{children}</ViewerProvider>;

describe("franchise and partner choices", () => {
  it("are not asked for, or shown, to a partner or franchise", () => {
    api.fetchOwnerChoices.mockClear();
    const { result } = renderHook(() => useOwnerChoices(), { wrapper: wrap(partnerViewer) });
    expect(api.fetchOwnerChoices).not.toHaveBeenCalled();
    expect(result.current).toEqual({ franchises: [], partners: [] });

    const { container } = render(
      <ViewerProvider value={partnerViewer}>
        <OwnerSelectFilters choices={result.current} franchiseId="" partnerId="" onFranchise={() => {}} onPartner={() => {}} />
      </ViewerProvider>,
    );
    expect(container).toBeEmptyDOMElement();
  });

  it("are loaded for an admin", async () => {
    api.fetchOwnerChoices.mockResolvedValue({ ok: true, data: { franchises: [], partners: [] } });
    renderHook(() => useOwnerChoices(), { wrapper: wrap(adminViewer("Ops", "o@x.in")) });
    await waitFor(() => expect(api.fetchOwnerChoices).toHaveBeenCalledTimes(1));
    render(
      <ViewerProvider value={adminViewer("Ops", "o@x.in")}>
        <OwnerSelectFilters choices={{ franchises: [], partners: [] }} franchiseId="" partnerId="" onFranchise={() => {}} onPartner={() => {}} />
      </ViewerProvider>,
    );
    expect(screen.getByTestId("filter-franchise")).toBeInTheDocument();
  });
});
