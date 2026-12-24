import { useCallback, useEffect, useRef, useState } from "react";
import type { ShopCustomerDetail } from "@shared/admin/shopAdminSchema";
import { fetchShopCustomer } from "@/lib/shopAdminApi";

export function useShopCustomers(ids: readonly (string | null | undefined)[]) {
  const [known, setKnown] = useState<ReadonlyMap<string, ShopCustomerDetail | null>>(() => new Map());
  const [attempt, setAttempt] = useState(0);
  const asked = useRef(new Set<string>());
  const key = [...new Set(ids.filter((id): id is string => !!id))].sort().join(" ");

  useEffect(() => {
    for (const id of key ? key.split(" ") : []) {
      if (asked.current.has(id)) continue;
      asked.current.add(id);
      void fetchShopCustomer(id).then((r) => {
        setKnown((m) => new Map(m).set(id, r.ok ? r.data : null));
      });
    }
  }, [key, attempt]);

  const failed = key ? key.split(" ").some((id) => known.get(id) === null) : false;
  const retry = useCallback(() => {
    const lost = [...known].filter(([, value]) => value === null).map(([id]) => id);
    for (const id of lost) asked.current.delete(id);
    setKnown((m) => new Map([...m].filter(([id]) => !lost.includes(id))));
    setAttempt((n) => n + 1);
  }, [known]);

  return { customers: known, failed, retry };
}
