"use client";

import { useEffect, useState } from "react";
import { fetchReleases } from "@/lib/appsApi";
import { releaseApps, releaseNames } from "./appRules";

export type ReleaseInfo = { names: ReadonlyMap<number, string>; apps: ReadonlyMap<number, string> };

const NONE: ReleaseInfo = { names: new Map(), apps: new Map() };

export function useReleaseInfo(wanted: boolean): ReleaseInfo {
  const [info, setInfo] = useState<ReleaseInfo>(NONE);
  useEffect(() => {
    if (!wanted) return;
    fetchReleases().then((result) => {
      if (result.ok) setInfo({ names: releaseNames(result.data.items), apps: releaseApps(result.data.items) });
    });
  }, [wanted]);
  return info;
}
