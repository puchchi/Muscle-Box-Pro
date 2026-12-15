"use client";

import { useState } from "react";
import { fetchSettingsFleet } from "@/lib/adminOpsApi";
import type { FleetSetting } from "@shared/admin/opsSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { AdminChecking } from "./AdminShell";
import { ConsoleLink } from "./machines/ConsoleLink";
import { MachinesShell } from "./machines/MachinesShell";
import { useMachineGuard } from "./machines/viewer";
import { Pill } from "./AdminUi";
import { Cell, Col, DataTable, FilterBar, formatIstStamp, Head, MachinesHeader, NoData, problemOf, ProblemPanel, TextFilter, type Problem } from "./machines/MachinesUi";
import { showValue } from "./machines/deviceSettingsRules";

export default function AdminDeviceSettings() {
  const guard = useMachineGuard();
  if (guard.state === "checking") return <AdminChecking />;
  return <DeviceSettings session={guard.session} />;
}

function DeviceSettings({ session }: { session: MachineViewer }) {
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");
  const [result, setResult] = useState<FleetSetting | null>(null);
  const [loading, setLoading] = useState(false);
  const [problem, setProblem] = useState<Problem | null>(null);

  async function search() {
    const name = key.trim();
    if (!name) {
      setProblem({ message: "Enter a setting name, for example ops.playAD.", issues: [] });
      return;
    }
    setLoading(true);
    const response = await fetchSettingsFleet(name, value.trim());
    setLoading(false);
    if (!response.ok) {
      setProblem(problemOf(response));
      return;
    }
    setProblem(null);
    setResult(response.data);
  }

  return (
    <MachinesShell session={session} section="deviceSettings">
      <MachinesHeader
        title="Machine settings"
        subtitle="One setting across every machine, as each last reported it. The machines own these, so they are changed on the machine. This reads every machine's latest report, so it takes a moment."
      />
      <ProblemPanel problem={problem} testId="fleet-settings-error" />

      <FilterBar
        onSearch={() => void search()}
        onReset={() => {
          setKey("");
          setValue("");
          setResult(null);
          setProblem(null);
        }}
      >
        <TextFilter label="Setting" value={key} onChange={setKey} testId="filter-setting-key" />
        <TextFilter label="Only machines where it is" value={value} onChange={setValue} testId="filter-setting-value" />
      </FilterBar>

      {result && result.machinesWithoutSnapshot > 0 && (
        <p className="mb-3 text-sm text-muted-foreground" data-testid="fleet-settings-missing">
          {result.machinesWithoutSnapshot} {result.machinesWithoutSnapshot === 1 ? "machine has" : "machines have"} never reported.
        </p>
      )}

      <DataTable testId="fleet-settings-table">
        <Head>
          <Col>Machine</Col>
          <Col>{result ? result.key : "Value"}</Col>
          <Col>Type</Col>
          <Col>Source</Col>
          <Col>Reported</Col>
        </Head>
        <tbody className="divide-y divide-border/70">
          {!result || result.items.length === 0 ? (
            <NoData colSpan={5} loading={loading} />
          ) : (
            result.items.map((item) => (
              <tr key={item.sn} className="hover:bg-secondary/40 transition-colors" data-testid={`row-setting-${item.sn}`}>
                <Cell className="whitespace-nowrap">
                  <ConsoleLink href={`/${encodeURIComponent(item.sn)}?tab=device`} className="font-semibold text-foreground hover:underline">
                    {item.machineName || item.deviceExtNo || item.sn}
                  </ConsoleLink>
                  <span className="block font-mono text-xs text-muted-foreground">{item.sn}</span>
                </Cell>
                <Cell className="font-medium">{showValue(item.value)}</Cell>
                <Cell className="text-muted-foreground">{item.type ?? "—"}</Cell>
                <Cell>
                  {item.source === "local" ? <Pill className="bg-violet-400/15 text-violet-200">Changed on the machine</Pill> : <span className="text-muted-foreground">{item.source ?? "—"}</span>}
                </Cell>
                <Cell className="whitespace-nowrap text-xs tabular-nums text-muted-foreground">{formatIstStamp(item.takenAt)}</Cell>
              </tr>
            ))
          )}
        </tbody>
      </DataTable>
    </MachinesShell>
  );
}
