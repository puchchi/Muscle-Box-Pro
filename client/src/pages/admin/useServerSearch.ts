import { useCallback, useEffect, useRef, useState } from "react";

export const MIN_SEARCH = 2;
const DELAY_MS = 300;

type SearchResult<T> = { ok: true; items: T[]; nextCursor?: string | null } | { ok: false };

type State<T> = { key: string; items: T[]; cursor: string | null; failed: boolean };

/**
 * Searches every record on the server, on top of whatever the page filters locally.
 * A failed search (an environment without the route) leaves only the local filter.
 */
export function useServerSearch<T>(
  query: string,
  search: (query: string, cursor: string | null) => Promise<SearchResult<T>>,
  scope = "",
) {
  const needle = query.trim();
  const key = needle.length >= MIN_SEARCH ? `${scope}\n${needle}` : "";
  const [state, setState] = useState<State<T>>({ key: "", items: [], cursor: null, failed: false });
  const [loadingMore, setLoadingMore] = useState(false);
  const [version, setVersion] = useState(0);
  const run = useRef(search);
  run.current = search;
  const current = useRef(key);
  current.current = key;

  const ask = useCallback(async (from: string | null) => {
    const asked = current.current;
    const result = await run.current(asked.slice(asked.indexOf("\n") + 1), from).catch(() => ({ ok: false as const }));
    if (current.current !== asked) return;
    setState((previous) => {
      if (!result.ok) return { key: asked, items: from ? previous.items : [], cursor: null, failed: true };
      const items = from ? [...previous.items, ...result.items] : result.items;
      return { key: asked, items, cursor: result.nextCursor ?? null, failed: false };
    });
  }, []);

  useEffect(() => {
    if (!key) return;
    const timer = setTimeout(() => void ask(null), DELAY_MS);
    return () => clearTimeout(timer);
  }, [key, version, ask]);

  const answered = key !== "" && state.key === key;
  return {
    items: answered ? state.items : [],
    searched: answered && !state.failed,
    failed: answered && state.failed,
    cursor: answered ? state.cursor : null,
    loadingMore,
    loadMore: async () => {
      setLoadingMore(true);
      await ask(state.cursor);
      setLoadingMore(false);
    },
    refresh: () => setVersion((v) => v + 1),
  };
}

/** Local matches plus server matches, newest first, without repeats. */
export function mergeMatches<T extends { createdAt: string | null }>(local: T[], found: T[], id: (row: T) => string): T[] {
  if (found.length === 0) return local;
  const rows = new Map([...found, ...local].map((row) => [id(row), row]));
  return Array.from(rows.values()).sort((a, b) => (b.createdAt ?? "").localeCompare(a.createdAt ?? ""));
}
