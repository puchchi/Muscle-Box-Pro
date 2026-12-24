"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchMachine, fetchModels } from "@/lib/adminMachineApi";
import type { Machine, MachineModel } from "@shared/admin/machinesSchema";
import type { MachineViewer } from "@shared/admin/viewerSchema";
import { ONLINE_WINDOW_MS, visibleTabs } from "../AdminMachineDetail";
import { MachineGoodsTab } from "./MachineGoodsTab";
import { MachineOwnerTab } from "./MachineOwnerTab";
import { MachinePinTab } from "./MachinePinTab";
import { MachineRemoteTab } from "./MachineRemoteTab";
import { MachineSettingsTab } from "./MachineSettingsTab";
import { MachineStockTab } from "./MachineStockTab";
import { MachineTimelineTab } from "./MachineTimelineTab";
import { MachineDeviceSettingsTab } from "./MachineDeviceSettingsTab";
import { MachineSyncStrip } from "./syncBits";
import { machineOpsConfigured } from "@/lib/adminOpsApi";
import { MachineVoicesTab } from "./MachineVoicesTab";
import { problemOf, ProblemPanel, type Problem } from "./MachinesUi";
import { useUnsavedGuard, useUrlState } from "../pageState";

const ORDER = ["stock", "goods", "settings", "owner", "voices", "pin", "remote", "timeline", "device"];

export function MachineWorkspace({ sn, session }: { sn: string; session: MachineViewer }) {
  const tabs = [...visibleTabs(session)].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  const [picked, setPicked] = useUrlState("tab");
  const [dirty, setDirty] = useState(false);
  const confirmLeave = useUnsavedGuard(dirty);
  const [modelsProblem, setModelsProblem] = useState<Problem | null>(null);
  const [machine, setMachine] = useState<Machine | null>(null);
  const [models, setModels] = useState<MachineModel[]>([]);
  const [problem, setProblem] = useState<Problem | null>(null);
  const tab = tabs.find((t) => t.id === picked) ?? tabs[0];
  const hasTabs = tab !== undefined;

  const reload = useCallback(async () => {
    const result = await fetchMachine(sn);
    if (!result.ok) {
      setProblem(problemOf(result));
      return null;
    }
    setProblem(null);
    setMachine(result.data.machine);
    return result.data.machine;
  }, [sn]);

  const loadModels = useCallback(async () => {
    const result = await fetchModels();
    if (result.ok) {
      setModels(result.data.items);
      setModelsProblem(null);
    } else setModelsProblem(problemOf(result));
  }, []);

  useEffect(() => {
    if (!hasTabs) return;
    void reload();
    void loadModels();
  }, [reload, loadModels, hasTabs]);

  const keepMqtt = useCallback((saved: Machine) => setMachine((was) => ({ ...saved, mqtt: saved.mqtt ?? was?.mqtt ?? null })), []);

  if (!tab) return null;
  const online = machine?.lastSeenAt ? Date.now() - new Date(machine.lastSeenAt).getTime() < ONLINE_WINDOW_MS : false;

  return (
    <div className="mt-3 border-t border-border pt-3" data-testid="machine-workspace">
      {tabs.length > 1 && (
        <div className="mb-3 flex flex-wrap gap-1" role="tablist" aria-label="Machine">
          {tabs.map((entry) => (
            <button
              key={entry.id}
              type="button"
              role="tab"
              aria-selected={entry.id === tab.id}
              onClick={() => {
                if (entry.id !== tab.id && confirmLeave()) setPicked(entry.id);
              }}
              className={`min-h-9 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                entry.id === tab.id ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
              }`}
              data-testid={`workspace-tab-${entry.id}`}
            >
              {entry.label}
            </button>
          ))}
        </div>
      )}
      <ProblemPanel problem={problem} testId="workspace-error" onRetry={() => void reload()} />
      <ProblemPanel problem={modelsProblem} testId="workspace-models-error" onRetry={() => void loadModels()} />
      {session.can.has("dataSync.view") && machineOpsConfigured() && <MachineSyncStrip sn={sn} />}
      {tab.id === "stock" && <MachineStockTab sn={sn} onDirtyChange={setDirty} />}
      {tab.id === "goods" && <MachineGoodsTab sn={sn} onDirtyChange={setDirty} />}
      {tab.id === "voices" && <MachineVoicesTab sn={sn} onSaved={() => void reload()} onDirtyChange={setDirty} />}
      {machine && tab.id === "settings" && <MachineSettingsTab machine={machine} models={models} online={online} onReload={reload} onSaved={keepMqtt} onDirtyChange={setDirty} />}
      {machine && tab.id === "owner" && <MachineOwnerTab machine={machine} onChanged={() => void reload()} />}
      {machine && tab.id === "pin" && <MachinePinTab machine={machine} onChanged={() => void reload()} onDirtyChange={setDirty} />}
      {machine && tab.id === "remote" && <MachineRemoteTab machine={machine} onReload={reload} />}
      {tab.id === "timeline" && <MachineTimelineTab sn={sn} />}
      {tab.id === "device" && <MachineDeviceSettingsTab sn={sn} />}
    </div>
  );
}
