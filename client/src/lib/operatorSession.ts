import { apiRequest } from "./apiClient";

export type OperatorSession = {
  operatorId: string;
  name: string;
  machines: string[];
  expiresAt: string | null;
};

type OperatorSessionResponse = {
  operatorId?: unknown;
  name?: unknown;
  machines?: unknown;
  expiresAt?: unknown;
  sessionToken?: unknown;
};

export function asOperatorSession(body: OperatorSessionResponse | undefined, fallbackId: string): OperatorSession {
  const operatorId = typeof body?.operatorId === "string" ? body.operatorId : fallbackId;
  return {
    operatorId,
    name: typeof body?.name === "string" ? body.name : operatorId,
    machines: Array.isArray(body?.machines) ? body.machines.filter((m): m is string => typeof m === "string") : [],
    expiresAt: typeof body?.expiresAt === "string" ? body.expiresAt : null,
  };
}

export async function fetchOperatorSession(): Promise<OperatorSession | null> {
  const result = await apiRequest<OperatorSessionResponse>("GET", "/operator/session");
  if (!result.ok || typeof result.data?.operatorId !== "string") return null;
  return asOperatorSession(result.data, result.data.operatorId);
}
