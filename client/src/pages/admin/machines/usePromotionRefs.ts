"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchAllGoods, fetchAllMachines } from "@/lib/adminMachineApi";
import type { Good, MachineRow } from "@shared/admin/machinesSchema";
import { problemOf, type Problem } from "./MachinesUi";

export function useGoodsAndMachines() {
  const [goods, setGoods] = useState<Good[] | null>(null);
  const [machines, setMachines] = useState<MachineRow[]>([]);
  const [problem, setProblem] = useState<Problem | null>(null);

  const load = useCallback(async () => {
    setProblem(null);
    const [goodsResult, machinesResult] = await Promise.all([fetchAllGoods(), fetchAllMachines()]);
    if (goodsResult.ok) setGoods(goodsResult.data);
    if (machinesResult.ok) setMachines(machinesResult.data);
    setProblem(problemOf(goodsResult) ?? problemOf(machinesResult));
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return { goods, machines, refsProblem: problem, retryRefs: () => void load() };
}
