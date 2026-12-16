export type EventLine = { text: string; tone: "error" | "warning" | "plain" };

export function eventLines(text: string): EventLine[] {
  return text
    .split("\n")
    .filter((line) => line.trim() !== "")
    .map((line) => {
      let level: unknown;
      try {
        level = (JSON.parse(line) as { level?: unknown } | null)?.level;
      } catch {
        level = undefined;
      }
      return { text: line, tone: level === "E" ? "error" : level === "W" ? "warning" : "plain" };
    });
}

export const EVENT_TONE_CLASS: Record<EventLine["tone"], string> = {
  error: "text-rose-300",
  warning: "text-amber-200",
  plain: "text-foreground",
};
