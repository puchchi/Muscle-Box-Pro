import type { SalesStats } from "@shared/admin/machinesSchema";
import { formatInr } from "@shared/partnership/summary";

export type SalesDay = { date: string; amountInr: number; drinks: number };

const DAY_MS = 86_400_000;
const MAX_DAYS = 62;

/** One entry per calendar day from `from` to `to`, zero where nothing sold. */
export function dailyTotals(sales: Pick<SalesStats, "from" | "to" | "rows">): SalesDay[] {
  const start = Date.parse(`${sales.from}T00:00:00Z`);
  const end = Date.parse(`${sales.to}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end) || end < start || (end - start) / DAY_MS >= MAX_DAYS) return [];
  const sold = new Map<string, { amountInr: number; drinks: number }>();
  for (const row of sales.rows) {
    const day = sold.get(row.period) ?? { amountInr: 0, drinks: 0 };
    day.amountInr += row.amountInr;
    day.drinks += row.drinks;
    sold.set(row.period, day);
  }
  const days: SalesDay[] = [];
  for (let t = start; t <= end; t += DAY_MS) {
    const date = new Date(t).toISOString().slice(0, 10);
    days.push({ date, ...(sold.get(date) ?? { amountInr: 0, drinks: 0 }) });
  }
  return days;
}

const dayLabel = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

const drinksLabel = (n: number) => `${n.toLocaleString("en-IN")} ${n === 1 ? "drink" : "drinks"}`;

export function DailySalesChart({ sales }: { sales: Pick<SalesStats, "from" | "to" | "rows"> }) {
  const days = dailyTotals(sales);
  if (days.length < 2) return null;
  const max = Math.max(...days.map((d) => d.amountInr));
  const best = days.reduce((a, b) => (b.amountInr > a.amountInr ? b : a));
  const first = days[0]!;
  const last = days[days.length - 1]!;
  const summary =
    max > 0
      ? `Sales by day, ${dayLabel(first.date)} to ${dayLabel(last.date)}. Best day ${dayLabel(best.date)}, ${formatInr(best.amountInr)}.`
      : `Sales by day, ${dayLabel(first.date)} to ${dayLabel(last.date)}. Nothing sold yet.`;

  return (
    <section aria-labelledby="daily-sales-title" className="mt-4 rounded-2xl border border-border bg-card p-5" data-testid="daily-sales">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id="daily-sales-title" className="text-sm font-semibold text-foreground">
          Sales by day
        </h2>
        {max > 0 && (
          <p className="text-sm text-muted-foreground" data-testid="daily-sales-best">
            Best day: <span className="font-semibold tabular-nums text-foreground">{dayLabel(best.date)}</span>, {formatInr(best.amountInr)}
          </p>
        )}
      </div>
      <div role="img" aria-label={summary} className="mt-4 flex h-32 items-end gap-1" data-testid="daily-sales-bars">
        {days.map((day, index) => (
          <div
            key={day.date}
            title={`${dayLabel(day.date)}: ${formatInr(day.amountInr)}, ${drinksLabel(day.drinks)}`}
            className={`min-h-0.5 flex-1 rounded-t ${
              day.amountInr === 0 ? "bg-border" : index === days.length - 1 ? "bg-primary" : "bg-primary/45"
            }`}
            style={{ height: `${max > 0 ? Math.max((day.amountInr / max) * 100, 1.5) : 1.5}%` }}
          />
        ))}
      </div>
      <div className="mt-2 flex justify-between text-sm tabular-nums text-muted-foreground" aria-hidden="true">
        <span>{dayLabel(first.date)}</span>
        <span>{dayLabel(last.date)}</span>
      </div>
      <table className="sr-only">
        <caption>Sales by day</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">Sales</th>
            <th scope="col">Drinks</th>
          </tr>
        </thead>
        <tbody>
          {days.map((day) => (
            <tr key={day.date}>
              <th scope="row">{dayLabel(day.date)}</th>
              <td>{formatInr(day.amountInr)}</td>
              <td>{day.drinks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
