import { useEffect, useInsertionEffect } from "react";
import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useUrlDraft, useUrlState } from "@/pages/admin/pageState";

function Search() {
  const [query, setQuery] = useUrlState("q");
  const [text] = useUrlDraft(query);
  useEffect(() => {
    if (text === query) return;
    const timer = setTimeout(() => setQuery(text), 300);
    return () => clearTimeout(timer);
  }, [text, query, setQuery]);
  return <input readOnly value={text} data-testid="search" />;
}

// Next moves the address after the new page has rendered, not before.
function Navigation() {
  useInsertionEffect(() => window.history.replaceState(null, "", "/admin/machines"), []);
  return <Search />;
}

afterEach(() => {
  vi.useRealTimers();
  window.history.replaceState(null, "", "/");
});

describe("URL-backed search after a client-side navigation", () => {
  it("does not re-apply the previous page's search", () => {
    vi.useFakeTimers();
    window.history.replaceState(null, "", "/admin/partners?q=abc");
    render(<Navigation />);
    act(() => void vi.advanceTimersByTime(1000));
    expect(screen.getByTestId("search")).toHaveProperty("value", "");
    expect(window.location.search).toBe("");
  });
});
