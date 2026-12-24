export function readUrlParam(key: string, router?: { get(key: string): string | null } | null): string {
  const address = typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get(key);
  return address ?? router?.get(key) ?? "";
}

export function writeUrlParams(params: Record<string, string>) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(params)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  window.history.replaceState(window.history.state, "", url);
}
