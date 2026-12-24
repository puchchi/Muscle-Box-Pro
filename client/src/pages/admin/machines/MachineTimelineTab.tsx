"use client";

import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { fetchTimeline } from "@/lib/adminOpsApi";
import type { TimelineEvent } from "@shared/admin/opsSchema";
import { Pill } from "../AdminUi";
import { Cell, Col, DataTable, formatIstStamp, Head, LoadMore, NoData, problemOf, ProblemPanel, type Problem } from "./MachinesUi";
import { TIMELINE_LEVEL_LABEL } from "./alertRules";

export function MachineTimelineTab({ sn }: { sn: string }) {
  const [rows, setRows] = useState<TimelineEvent[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [problem, setProblem] = useState<Problem | null>(null);

  const page = useCallback(
    async (from: string | null) => {
      setLoading(true);
      setProblem(null);
      const result = await fetchTimeline(sn, from);
      setLoading(false);
      if (!result.ok) {
        setProblem(problemOf(result));
        if (!from) {
          setRows([]);
          setCursor(null);
        }
        return;
      }
      setProblem(null);
      setRows((r) => (from ? [...r, ...result.data.items] : result.data.items));
      setCursor(result.data.nextCursor);
    },
    [sn],
  );

  useEffect(() => {
    void page(null);
  }, [page]);

  return (
    <div data-testid="machine-timeline">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">Every event the machine sent, newest first. The last 7 days are shown, and events are kept for 90 days.</p>
        <Button type="button" size="sm" variant="outline" onClick={() => void page(null)} disabled={loading} className="rounded-lg cursor-pointer">
          Refresh
        </Button>
      </div>
      <ProblemPanel problem={problem} testId="timeline-error" onRetry={() => void page(rows.length > 0 ? cursor : null)} />
      <DataTable testId="timeline-table">
        <Head>
          <Col>Time</Col>
          <Col>Level</Col>
          <Col>Event</Col>
          <Col>Details</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {rows.length === 0 ? (
            <NoData colSpan={4} loading={loading} message={problem ? "Couldn't load the timeline. Try again above." : undefined} />
          ) : (
            rows.map((event, index) => {
              const level = TIMELINE_LEVEL_LABEL[event.level];
              const fields = Object.entries(event.fields);
              return (
                <tr key={`${event.at}-${index}`} className="align-top hover:bg-secondary/40 transition-colors" data-testid={`row-timeline-${index}`}>
                  <Cell className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{formatIstStamp(event.at)}</Cell>
                  <Cell>{level ? <Pill className={level.className}>{level.text}</Pill> : <span className="text-xs text-muted-foreground">{event.level}</span>}</Cell>
                  <Cell className="min-w-[10rem]">
                    <span className="block font-semibold text-foreground">{event.event}</span>
                    <span className="block font-mono text-xs text-muted-foreground">{event.type}</span>
                  </Cell>
                  <Cell className="min-w-[14rem]">
                    {fields.length === 0 ? (
                      <span className="text-muted-foreground">—</span>
                    ) : (
                      <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-0.5 text-xs">
                        {fields.map(([key, value]) => (
                          <div key={key} className="contents">
                            <dt className="text-muted-foreground">{key}</dt>
                            <dd className="break-all text-foreground">{String(value)}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </Cell>
                </tr>
              );
            })
          )}
        </tbody>
      </DataTable>
      {cursor && <LoadMore onClick={() => page(cursor)} loading={loading} />}
    </div>
  );
}
