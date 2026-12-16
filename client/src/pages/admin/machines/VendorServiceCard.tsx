"use client";

import { useState } from "react";
import { Card, Pill } from "../AdminUi";
import { Cell, Col, DataTable, formatIstStamp, Head } from "./MachinesUi";
import { methodsCaption, parseInnohiProbe, type InnohiProbe } from "./innohiProbe";

const yesNo = (value: boolean | null) => (value === null ? "—" : value ? "Yes" : "No");

function CopyRom({ rom }: { rom: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        void navigator.clipboard?.writeText(rom).then(() => setCopied(true));
      }}
      title="Copy"
      className="block max-w-full break-all rounded text-left font-mono text-xs text-foreground hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      data-testid="probe-rom"
    >
      {rom}
      <span className="ml-2 font-sans text-muted-foreground" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}

export function VendorServiceCard({ device, takenAt }: { device: Record<string, unknown>; takenAt: string | null }) {
  const probe: InnohiProbe | null = parseInnohiProbe(device);
  if (!probe) return null;
  const hasExtra = Object.keys(probe.extra).length > 0;
  return (
    <Card
      title="ROM vendor service"
      note={`As of the snapshot taken ${formatIstStamp(takenAt)}. Fetch settings takes a new one.`}
      testId="settings-vendor"
      action={
        probe.stubFound === null ? undefined : (
          <Pill className={probe.stubFound ? "bg-emerald-400/15 text-emerald-200" : "bg-secondary text-muted-foreground"} testId="probe-status">
            {probe.stubFound ? "Vendor service reachable" : "Not reachable"}
          </Pill>
        )
      }
    >
      <div className="space-y-4 px-4 py-3 sm:px-5">
        <dl className="grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
          {probe.interfaceFound !== null && (
            <div className="flex items-baseline justify-between gap-3 border-b border-border/50 pb-1.5">
              <dt className="text-muted-foreground">Interface found</dt>
              <dd className="font-medium text-foreground" data-testid="probe-interface">
                {yesNo(probe.interfaceFound)}
              </dd>
            </div>
          )}
          {probe.methodCount !== null && (
            <div className="flex items-baseline justify-between gap-3 border-b border-border/50 pb-1.5">
              <dt className="text-muted-foreground">Methods</dt>
              <dd className="font-medium text-foreground" data-testid="probe-count">
                {probe.methodCount} {probe.methodCount === 1 ? "method" : "methods"} on the ROM
              </dd>
            </div>
          )}
          {probe.rom !== null && (
            <div className="border-b border-border/50 pb-1.5 sm:col-span-2">
              <dt className="mb-1 text-muted-foreground">ROM</dt>
              <dd>
                <CopyRom rom={probe.rom} />
              </dd>
            </div>
          )}
        </dl>

        {probe.methods.length > 0 && (
          <DataTable testId="probe-methods">
            <caption className="px-4 py-2 text-left text-xs text-muted-foreground" data-testid="probe-caption">
              {methodsCaption(probe.methods.length, probe.methodCount)}
            </caption>
            <Head>
              <Col>Name</Col>
              <Col>Signature</Col>
              <Col align="right">Code</Col>
            </Head>
            <tbody className="divide-y divide-border/70">
              {probe.methods.map((method) => (
                <tr key={method.name}>
                  <Cell className="font-mono text-xs">{method.name}</Cell>
                  <Cell className="break-all font-mono text-xs text-muted-foreground">{method.signature}</Cell>
                  <Cell align="right" className="tabular-nums">{method.code}</Cell>
                </tr>
              ))}
            </tbody>
          </DataTable>
        )}

        {hasExtra && (
          <details data-testid="probe-raw">
            <summary className="cursor-pointer text-sm font-medium text-muted-foreground">Raw</summary>
            <pre className="mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-xl border border-border bg-background p-3 font-mono text-xs text-foreground">
              {JSON.stringify(probe.extra, null, 2)}
            </pre>
          </details>
        )}
      </div>
    </Card>
  );
}
