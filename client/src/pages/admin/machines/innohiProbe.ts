export type ProbeMethod = { name: string; signature: string; code: string };

export type InnohiProbe = {
  stubFound: boolean | null;
  interfaceFound: boolean | null;
  methodCount: number | null;
  rom: string | null;
  methods: ProbeMethod[];
  extra: Record<string, unknown>;
};

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const KNOWN_KEYS = ["stubFound", "interfaceFound", "methodCount", "methods", "codes", "rom"];
const show = (value: unknown) => (typeof value === "string" ? value : JSON.stringify(value));

export function parseInnohiProbe(device: Record<string, unknown>): InnohiProbe | null {
  const raw = device.innohiProbe;
  if (!isRecord(raw)) return null;
  const extra: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(raw)) if (!KNOWN_KEYS.includes(key)) extra[key] = value;

  const bool = (key: string) => (typeof raw[key] === "boolean" ? (raw[key] as boolean) : null);
  const methods = isRecord(raw.methods) ? raw.methods : null;
  const codes = isRecord(raw.codes) ? raw.codes : {};
  for (const key of ["methods", "codes"]) if (raw[key] !== undefined && !isRecord(raw[key])) extra[key] = raw[key];
  const methodCount = typeof raw.methodCount === "number" && Number.isFinite(raw.methodCount) ? raw.methodCount : null;
  if (raw.methodCount !== undefined && methodCount === null) extra.methodCount = raw.methodCount;
  const rom = typeof raw.rom === "string" ? raw.rom : null;
  if (raw.rom !== undefined && rom === null) extra.rom = raw.rom;

  return {
    stubFound: bool("stubFound"),
    interfaceFound: bool("interfaceFound"),
    methodCount,
    rom,
    methods: methods
      ? Object.keys(methods)
          .sort((a, b) => a.localeCompare(b))
          .map((name) => ({ name, signature: show(methods[name]), code: codes[name] === undefined ? "-" : show(codes[name]) }))
      : [],
    extra,
  };
}

export function methodsCaption(shown: number, methodCount: number | null): string {
  return methodCount === null ? `The methods the app uses (${shown})` : `Only the methods the app uses are listed (${shown} of ${methodCount})`;
}
