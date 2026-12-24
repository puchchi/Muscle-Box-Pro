"use client";

import { GatedLink } from "./entityLinks";
import { useCan } from "./viewer";

/** Orders and Reports, already filtered to the record being viewed. */
export function ActivityLinks({ orders, report }: { orders?: Record<string, string>; report: Record<string, string> }) {
  const can = useCan();
  const className = "text-sm font-semibold text-primary hover:underline";
  const showOrders = orders && can("orders.view");
  const showReport = can("stats.view");
  if (!showOrders && !showReport) return null;
  return (
    <span className="flex gap-4">
      {showOrders && (
        <GatedLink need="orders.view" href={`/orders?${new URLSearchParams(orders)}`} className={className} testId="link-orders">
          Orders
        </GatedLink>
      )}
      {showReport && (
        <GatedLink need="stats.view" href={`/statistics?${new URLSearchParams(report)}`} className={className} testId="link-report">
          Report
        </GatedLink>
      )}
    </span>
  );
}
