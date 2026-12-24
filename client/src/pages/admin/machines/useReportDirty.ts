import { useEffect, useRef } from "react";

/** Lets the parent that switches tabs know this tab holds unsaved edits. */
export function useReportDirty(dirty: boolean, onDirtyChange?: (dirty: boolean) => void) {
  const report = useRef(onDirtyChange);
  report.current = onDirtyChange;
  useEffect(() => {
    report.current?.(dirty);
    return () => report.current?.(false);
  }, [dirty]);
}
