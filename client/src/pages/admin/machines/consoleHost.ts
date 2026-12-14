import { createContext, useContext } from "react";
import type { MachineViewer } from "@shared/admin/viewerSchema";

export type HostRegistration = { session: MachineViewer; section: string; onSignOut?: () => void; sessionNote?: string };

export type ConsoleHostValue = { register: (registration: HostRegistration) => void; hasChrome: boolean };

export const ConsoleHostContext = createContext<ConsoleHostValue | null>(null);

export const useConsoleHost = () => useContext(ConsoleHostContext);
