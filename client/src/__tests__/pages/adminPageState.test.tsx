import { render, renderHook, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useListHref, useRememberedPages, useRememberListAddress, useUnsavedGuard } from "@/pages/admin/pageState";
import { DialogCancel, MachineDialog } from "@/pages/admin/machines/MachinesUi";

const pressBack = async () => {
  const popped = new Promise((resolve) => window.addEventListener("popstate", resolve, { once: true }));
  window.history.back();
  await popped;
};

beforeEach(() => window.history.replaceState(null, "", "/admin/things"));
afterEach(() => {
  vi.restoreAllMocks();
  window.sessionStorage.clear();
});

describe("useUnsavedGuard and the Back button", () => {
  it("asks on Back and stays on the page when the answer is no", async () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    const back = vi.spyOn(window.history, "back");
    const view = renderHook(({ dirty }) => useUnsavedGuard(dirty), { initialProps: { dirty: true } });

    await pressBack();

    expect(confirm).toHaveBeenCalledTimes(1);
    expect(back).toHaveBeenCalledTimes(1);
    expect(window.history.state?.mbpUnsavedTrap).toBe(true);
    view.unmount();
  });

  it("goes back without asking once the edits are saved", async () => {
    const confirm = vi.spyOn(window, "confirm").mockReturnValue(false);
    const view = renderHook(({ dirty }) => useUnsavedGuard(dirty), { initialProps: { dirty: true } });
    view.rerender({ dirty: false });
    const back = vi.spyOn(window.history, "back");

    await pressBack();

    expect(confirm).not.toHaveBeenCalled();
    expect(back).toHaveBeenCalledTimes(2);
    view.unmount();
  });
});

describe("useRememberedPages", () => {
  it("asks for each missing page once", async () => {
    window.history.replaceState(null, "", "/admin/things?pages=3");
    const loadMore = vi.fn();
    const view = renderHook((props) => useRememberedPages({ ...props, hasMore: true, loadMore }), {
      initialProps: { loaded: 1, busy: false },
    });

    view.rerender({ loaded: 1, busy: false });
    expect(loadMore).toHaveBeenCalledTimes(1);
    view.rerender({ loaded: 2, busy: false });
    expect(loadMore).toHaveBeenCalledTimes(2);
    view.rerender({ loaded: 4, busy: false });
    await waitFor(() => expect(window.location.search).toBe("?pages=4"));
  });
});

describe("list addresses", () => {
  it("gives a detail page the filters the list last had", async () => {
    window.history.replaceState(null, "", "/admin/things?q=iron");
    renderHook(() => useRememberListAddress("/admin/things"));
    const { result } = renderHook(() => useListHref("/admin/things"));
    await waitFor(() => expect(result.current).toBe("/admin/things?q=iron"));
  });
});

describe("Dialog Cancel button", () => {
  it("asks before dropping typed input", async () => {
    const onClose = vi.fn();
    const confirm = vi.spyOn(window, "confirm").mockReturnValueOnce(false).mockReturnValueOnce(true);
    render(
      <MachineDialog open dirty onClose={onClose} title="Edit" testId="dialog-edit" footer={<DialogCancel />}>
        <input />
      </MachineDialog>,
    );
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    confirm.mockRestore();
  });
});
