import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/** A value kept in the query string, so it survives reload, Back and copied links. */
export function useUrlState(key: string, fallback = ""): [string, (next: string) => void] {
  const [value, setValue] = useState(() =>
    typeof window === "undefined" ? fallback : (new URLSearchParams(window.location.search).get(key) ?? fallback),
  );
  // Next moves the address only after a client-side navigation has rendered.
  useEffect(() => {
    setValue(new URLSearchParams(window.location.search).get(key) ?? fallback);
  }, [key, fallback]);
  const set = useCallback(
    (next: string) => {
      setValue(next);
      const url = new URL(window.location.href);
      if (next === fallback || next === "") url.searchParams.delete(key);
      else url.searchParams.set(key, next);
      window.history.replaceState(window.history.state, "", url);
    },
    [key, fallback],
  );
  return [value, set];
}

/** An input's unapplied text, reset whenever the applied URL value changes underneath it. */
export function useUrlDraft(applied: string): [string, (next: string) => void] {
  const [draft, setDraft] = useState(applied);
  const [seen, setSeen] = useState(applied);
  if (seen !== applied) {
    setSeen(applied);
    setDraft(applied);
  }
  return [draft, setDraft];
}

type UrlSort<K extends string> = { key: K; dir: "asc" | "desc" };

/** A column sort kept in the query string as `key:dir`. */
export function useUrlSort<K extends string>(keys: readonly K[]): [UrlSort<K> | null, (next: UrlSort<K> | null) => void] {
  const [raw, setRaw] = useUrlState("sort");
  const [name, dir] = raw.split(":");
  const key = keys.find((candidate) => candidate === name);
  const sort = useMemo(
    () => (key && (dir === "asc" || dir === "desc") ? { key, dir: dir as "asc" | "desc" } : null),
    [key, dir],
  );
  const set = useCallback((next: UrlSort<K> | null) => setRaw(next ? `${next.key}:${next.dir}` : ""), [setRaw]);
  return [sort, set];
}

export const DISCARD_MESSAGE = "You have unsaved changes. Discard them?";

/** Warns before unsaved edits are lost. Call the result before an in-page switch that drops them. */
export function useUnsavedGuard(dirty: boolean): () => boolean {
  useEffect(() => {
    if (!dirty) return;
    const beforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    // Next's client-side links never fire beforeunload.
    const linkClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link || link.getAttribute("target") === "_blank" || link.getAttribute("href")?.startsWith("#")) return;
      if (window.confirm(DISCARD_MESSAGE)) return;
      event.preventDefault();
      event.stopPropagation();
    };
    window.addEventListener("beforeunload", beforeUnload);
    document.addEventListener("click", linkClick, true);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      document.removeEventListener("click", linkClick, true);
    };
  }, [dirty]);
  return useCallback(() => !dirty || window.confirm(DISCARD_MESSAGE), [dirty]);
}

/** Returns a ticket per request; a ticket reads false once a newer request has started. */
export function useLatest(): () => () => boolean {
  const counter = useRef(0);
  return useCallback(() => {
    const mine = ++counter.current;
    return () => mine === counter.current;
  }, []);
}
