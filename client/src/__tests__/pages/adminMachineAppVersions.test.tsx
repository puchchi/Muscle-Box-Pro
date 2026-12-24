import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { MachineViewer, Permission } from "@shared/admin/viewerSchema";

const api = vi.hoisted(() => ({
  fetchReleases: vi.fn(),
  fetchOffers: vi.fn(),
  fetchAudit: vi.fn(),
  approveOffer: vi.fn(),
  rejectOffer: vi.fn(),
  stopOffer: vi.fn(),
  requestOffer: vi.fn(),
  renameRelease: vi.fn(),
  deleteRelease: vi.fn(),
  createRelease: vi.fn(),
  uploadApk: vi.fn(),
  fetchAllMachines: vi.fn(),
  viewer: { current: null as MachineViewer | null },
}));
vi.mock("@/lib/appsApi", () => api);
vi.mock("@/lib/adminMachineApi", () => ({ fetchAllMachines: api.fetchAllMachines }));
vi.mock("@/pages/admin/machines/viewer", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/viewer")>()),
  useMachineGuard: () => ({ state: "ready", session: api.viewer.current }),
}));
vi.mock("@/pages/admin/machines/MachinesShell", () => ({
  MachinesShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock("@/pages/admin/machines/ConsoleLink", () => ({
  ConsoleLink: ({ children, href }: { children: React.ReactNode; href: string }) => <a href={href}>{children}</a>,
}));

import { auditSchema, offerSchema, releaseSchema } from "@shared/admin/appsSchema";
import AdminMachineApps from "@/pages/admin/AdminMachineApps";
import { OfferDialog } from "@/pages/admin/machines/OfferDialog";
import { ReleaseDialog } from "@/pages/admin/machines/ReleaseDialog";
import {
  apkProblem,
  auditActionLabel,
  formatSize,
  matchesMachine,
  offerProblem,
  offerSummary,
} from "@/pages/admin/machines/appsRules";

const viewer = (can: Permission[], over: Partial<MachineViewer> = {}): MachineViewer => ({
  role: "admin",
  name: "Asha",
  email: "asha@x.in",
  operatorId: null,
  franchiseId: null,
  partnerId: null,
  partnerType: null,
  partnerName: null,
  can: new Set(can),
  ...over,
});

const VIEW: Permission[] = ["apps.view"];
const ALL: Permission[] = ["apps.view", "apps.edit", "apps.approve.edit"];

const release = (over: Record<string, unknown> = {}) =>
  releaseSchema.parse({
    versionCode: 4,
    versionName: "0.4.1",
    sha256: "ab12",
    size: 12 * 1024 * 1024,
    signedBy: "MuscleBoxPro",
    uploadedBy: "ravi@x.in",
    uploadedAt: "2026-12-05T10:00:00Z",
    counts: { onIt: 3, offered: 5, downloading: 1, waiting: 2, failed: 1 },
    ...over,
  });

const offer = (over: Record<string, unknown> = {}) =>
  offerSchema.parse({
    id: "o1",
    versionCode: 4,
    versionName: "0.4.1",
    serials: ["SN1", "SN2"],
    note: "canary",
    state: "pending",
    requestedBy: "ravi@x.in",
    requestedAt: "2026-12-05T11:00:00Z",
    ...over,
  });

const machine = (sn: string, over: Record<string, unknown> = {}) => ({
  sn,
  deviceExtNo: `D-${sn}`,
  name: `Machine ${sn}`,
  modelId: "m",
  modelName: "M",
  enabled: true,
  online: true,
  lastSeenAt: "2026-12-05T10:00:00Z",
  runStatus: 0,
  faultStatus: "normal",
  faultRemark: "",
  statusAt: null,
  stockStatus: "normal",
  stockRemark: "",
  restartPending: false,
  appVersionCode: 3,
  appVersionName: "0.4.0",
  ...over,
});

const ok = (data: unknown) => ({ ok: true, data });
const refused = (message: string, fieldErrors?: Record<string, string>) => ({
  ok: false,
  error: { code: "validation", message, fieldErrors },
  issues: [],
});

beforeEach(() => {
  vi.clearAllMocks();
  api.viewer.current = viewer(ALL);
  api.fetchReleases.mockResolvedValue(ok({ items: [release()] }));
  api.fetchOffers.mockImplementation(async (state: string) => ok({ items: state === "pending" ? [offer()] : [] }));
  api.fetchAudit.mockResolvedValue(ok(auditSchema.parse({ items: [{ at: "2026-12-05T11:00:00Z", by: "ravi@x.in", action: "offer.requested", versionCode: 4, serials: ["SN1"] }], nextCursor: null })));
  api.fetchAllMachines.mockResolvedValue(ok([machine("SN1"), machine("SN2", { appVersionCode: null, appVersionName: null }), machine("SN3", { gsEnabled: true, gsApps: { "com.yj.coffeemachines": "enabled" } })]));
});

describe("app version rules", () => {
  it("only takes an .apk of up to 100 MB", () => {
    expect(apkProblem({ name: "a.APK", size: 5 })).toBeNull();
    expect(apkProblem({ name: "a.zip", size: 5 })).toMatch(/\.apk/);
    expect(apkProblem({ name: "a.apk", size: 0 })).toMatch(/empty/);
    expect(apkProblem({ name: "a.apk", size: 100 * 1024 * 1024 + 1 })).toMatch(/100 MB/);
  });

  it("allows 1 to 50 machines and has no all-machines shortcut", () => {
    expect(offerProblem([])).toMatch(/at least one/);
    expect(offerProblem(["a"])).toBeNull();
    expect(offerProblem(Array.from({ length: 50 }, (_, i) => String(i)))).toBeNull();
    expect(offerProblem(Array.from({ length: 51 }, (_, i) => String(i)))).toMatch(/50/);
  });

  it("words the summary, the size and the audit action", () => {
    expect(offerSummary("0.4.1", 1)).toBe("Send 0.4.1 to 1 machine");
    expect(offerSummary("0.4.1", 2)).toBe("Send 0.4.1 to 2 machines");
    expect(formatSize(12 * 1024 * 1024)).toBe("12.0 MB");
    expect(formatSize(300)).toBe("1 KB");
    expect(auditActionLabel("offer.requested")).toBe("Offer requested");
    expect(matchesMachine({ sn: "SN9", name: "Gym A", deviceExtNo: "D-9" }, "gym")).toBe(true);
    expect(matchesMachine({ sn: "SN9", name: "Gym A", deviceExtNo: "D-9" }, "zzz")).toBe(false);
  });
});

describe("App versions page", () => {
  it("lists releases with the counts the server sent", async () => {
    render(<AdminMachineApps />);
    const row = await screen.findByTestId("row-release-4");
    expect(within(row).getByText("0.4.1 (4)")).toBeInTheDocument();
    expect(within(row).getByText("Signed")).toBeInTheDocument();
    expect(within(row).getByTitle("Signed by MuscleBoxPro")).toBeInTheDocument();
    expect(within(row).getByText("12.0 MB")).toBeInTheDocument();
    expect(row.textContent).toMatch(/3.*5.*1.*2.*1/);
  });

  it("shows the fleet with a dash for a machine that has not reported, and the vendor app in red", async () => {
    render(<AdminMachineApps />);
    const silent = await screen.findByTestId("row-fleet-SN2");
    expect(within(silent).getAllByText("—").length).toBeGreaterThanOrEqual(3);
    expect(within(await screen.findByTestId("row-fleet-SN3")).getByText("Vendor vending app")).toBeInTheDocument();
    expect(within(await screen.findByTestId("row-fleet-SN1")).getByText("0.4.0 (3)")).toBeInTheDocument();
  });

  it("lists the audit trail", async () => {
    render(<AdminMachineApps />);
    expect(await screen.findByText("Offer requested")).toBeInTheDocument();
    expect(within(screen.getByTestId("row-audit")).getByText("0.4.1 (4)")).toBeInTheDocument();
  });

  it("offers a view-only admin no way to change anything", async () => {
    api.viewer.current = viewer(VIEW);
    render(<AdminMachineApps />);
    await screen.findByTestId("row-release-4");
    expect(screen.queryByTestId("button-new-release")).not.toBeInTheDocument();
    expect(screen.queryByTestId("offer-release-4")).not.toBeInTheDocument();
    expect(screen.queryByTestId("approve-o1")).not.toBeInTheDocument();
    expect(screen.queryByTestId("reject-o1")).not.toBeInTheDocument();
  });

  it("lets the admin who asked approve it too", async () => {
    api.fetchOffers.mockImplementation(async (state: string) => ok({ items: state === "pending" ? [offer({ requestedBy: "asha@x.in" })] : [] }));
    render(<AdminMachineApps />);
    expect(await screen.findByTestId("approve-o1")).toBeEnabled();
  });

  it("shows the server's sentence when it refuses an approval", async () => {
    api.approveOffer.mockResolvedValue({
      ok: false,
      error: { code: "forbidden", message: "Not allowed.", fieldErrors: { approver: "Another admin has to approve this offer." } },
      issues: [],
    });
    const user = userEvent.setup();
    render(<AdminMachineApps />);
    await user.click(await screen.findByTestId("approve-o1"));
    await user.click(await screen.findByTestId("apps-confirm-confirm"));
    expect(await screen.findByTestId("apps-error")).toHaveTextContent("Another admin has to approve this offer.");
  });

  it("lets a second admin approve and reloads", async () => {
    api.approveOffer.mockResolvedValue(ok({}));
    const user = userEvent.setup();
    render(<AdminMachineApps />);
    const approve = await screen.findByTestId("approve-o1");
    expect(approve).toBeEnabled();
    await user.click(approve);
    expect(api.approveOffer).not.toHaveBeenCalled();
    expect(screen.getByRole("dialog")).toHaveTextContent("can't go back to an older version");
    await user.click(screen.getByTestId("apps-confirm-confirm"));
    await waitFor(() => expect(api.approveOffer).toHaveBeenCalledWith("o1"));
    expect(await screen.findByTestId("apps-notice")).toHaveTextContent("now being sent");
    expect(api.fetchReleases).toHaveBeenCalledTimes(2);
  });

  it("rejects only after a confirmation", async () => {
    api.rejectOffer.mockResolvedValue(ok({}));
    const user = userEvent.setup();
    render(<AdminMachineApps />);
    await user.click(await screen.findByTestId("reject-o1"));
    expect(api.rejectOffer).not.toHaveBeenCalled();
    await user.click(await screen.findByTestId("apps-confirm-confirm"));
    await waitFor(() => expect(api.rejectOffer).toHaveBeenCalledWith("o1"));
  });

  it("explains that going back needs a new build, and stops an active offer after a confirmation", async () => {
    api.fetchOffers.mockImplementation(async (state: string) => ok({ items: state === "active" ? [offer({ id: "o2", state: "active", counts: { onIt: 1, offered: 2, downloading: 0, waiting: 1, failed: 0 } })] : [] }));
    api.stopOffer.mockResolvedValue(ok({}));
    const user = userEvent.setup();
    render(<AdminMachineApps />);
    expect(await screen.findByText(/can't go back to an older version/i)).toBeInTheDocument();
    await user.click(await screen.findByTestId("stop-o2"));
    await user.click(await screen.findByTestId("apps-confirm-confirm"));
    await waitFor(() => expect(api.stopOffer).toHaveBeenCalledWith("o2"));
  });

  it("shows the server's problem when a list cannot be read", async () => {
    api.fetchReleases.mockResolvedValue({ ok: false, error: { code: "not_found", message: "Not found." }, issues: [] });
    render(<AdminMachineApps />);
    expect(await screen.findByTestId("apps-error")).toBeInTheDocument();
  });
});

describe("New release dialog", () => {
  const pick = async (file: File) => userEvent.setup({ applyAccept: false }).upload(await screen.findByTestId("input-apk"), file);

  it("refuses a file that is not an apk without uploading it", async () => {
    render(<ReleaseDialog onClose={vi.fn()} onCreated={vi.fn()} />);
    await pick(new File(["x"], "notes.txt"));
    expect(await screen.findByTestId("release-refusal")).toHaveTextContent(".apk");
    expect(api.uploadApk).not.toHaveBeenCalled();
  });

  it("uploads, then creates only when asked, and shows what the server found", async () => {
    api.uploadApk.mockResolvedValue(ok({ uploadId: "u1" }));
    api.createRelease.mockResolvedValue(ok({ release: release() }));
    const onCreated = vi.fn();
    const user = userEvent.setup();
    render(<ReleaseDialog onClose={vi.fn()} onCreated={onCreated} />);
    await pick(new File(["x"], "muscle.apk"));
    expect(await screen.findByTestId("release-uploaded")).toBeInTheDocument();
    expect(api.createRelease).not.toHaveBeenCalled();
    await user.click(screen.getByTestId("button-create-release"));
    const found = await screen.findByTestId("release-found");
    expect(api.createRelease).toHaveBeenCalledWith("u1");
    expect(found).toHaveTextContent("0.4.1 (4)");
    expect(found).toHaveTextContent("ab12");
    expect(found).toHaveTextContent("MuscleBoxPro");
    expect(onCreated).toHaveBeenCalled();
  });

  it("shows the server's refusal sentence as given", async () => {
    api.uploadApk.mockResolvedValue(ok({ uploadId: "u1" }));
    api.createRelease.mockResolvedValue(refused("Refused.", { file: "This version is not higher than the last one." }));
    const user = userEvent.setup();
    render(<ReleaseDialog onClose={vi.fn()} onCreated={vi.fn()} />);
    await pick(new File(["x"], "muscle.apk"));
    await user.click(await screen.findByTestId("button-create-release"));
    expect(await screen.findByTestId("release-refusal")).toHaveTextContent("This version is not higher than the last one.");
  });

  it("says so when the file never arrives", async () => {
    api.uploadApk.mockResolvedValue(refused("The file didn't upload. Check your connection and try again."));
    render(<ReleaseDialog onClose={vi.fn()} onCreated={vi.fn()} />);
    await pick(new File(["x"], "muscle.apk"));
    expect(await screen.findByTestId("release-refusal")).toHaveTextContent("didn't upload");
    expect(screen.getByTestId("button-create-release")).toBeDisabled();
  });
});

describe("Offer dialog", () => {
  const fleet = [
    machine("SN1"),
    machine("SN2", { appVersionCode: null, appVersionName: null }),
    machine("SN3", { name: "Gym Pune" }),
  ] as never[];

  const open = (onRequested = vi.fn()) => {
    render(<OfferDialog release={release()} fleet={fleet} onClose={vi.fn()} onRequested={onRequested} />);
    return onRequested;
  };

  it("lists only machines that reported, and has no all-machines button", async () => {
    open();
    expect(await screen.findByTestId("offer-pick-SN1")).toBeInTheDocument();
    expect(screen.queryByTestId("offer-pick-SN2")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /all machines/i })).not.toBeInTheDocument();
  });

  it("names the machines that cannot be offered yet instead of hiding them", async () => {
    open();
    expect(await screen.findByTestId("offer-silent")).toHaveTextContent("Can't be sent to yet (1)");
    expect(screen.getByTestId("offer-silent-list")).toHaveTextContent("SN2");
  });

  it("says why when no machine can be offered", async () => {
    render(<OfferDialog release={release()} fleet={[machine("SN2", { appVersionCode: null })] as never[]} onClose={vi.fn()} onRequested={vi.fn()} />);
    expect(await screen.findByTestId("offer-no-machines")).toHaveTextContent("No machine is ready for an update yet.");
    expect(screen.getByTestId("offer-silent")).toBeInTheDocument();
  });

  it("filters by name, and counts the ticked machines in the summary", async () => {
    const user = userEvent.setup();
    open();
    expect(screen.getByTestId("offer-summary")).toHaveTextContent("Send 0.4.1 (4) to 0 machines");
    await user.type(await screen.findByTestId("offer-search"), "pune");
    expect(screen.queryByTestId("offer-pick-SN1")).not.toBeInTheDocument();
    await user.click(screen.getByTestId("offer-pick-SN3"));
    expect(screen.getByTestId("offer-summary")).toHaveTextContent("Send 0.4.1 (4) to 1 machine");
  });

  it("asks for a machine before sending anything", async () => {
    const user = userEvent.setup();
    open();
    await user.click(await screen.findByTestId("button-request-offer"));
    expect(screen.getByTestId("offer-check-error")).toBeInTheDocument();
    expect(api.requestOffer).not.toHaveBeenCalled();
  });

  it("requests an offer with the ticked serials and the note", async () => {
    api.requestOffer.mockResolvedValue(ok({}));
    const user = userEvent.setup();
    const onRequested = open();
    await user.click(await screen.findByTestId("offer-pick-SN1"));
    await user.click(screen.getByTestId("offer-pick-SN3"));
    await user.type(screen.getByTestId("offer-note"), " canary ");
    await user.click(screen.getByTestId("button-request-offer"));
    await waitFor(() => expect(api.requestOffer).toHaveBeenCalledWith({ versionCode: 4, serials: ["SN1", "SN3"], note: "canary" }));
    expect(onRequested).toHaveBeenCalled();
  });

  it("shows the canary refusal as the server worded it", async () => {
    api.requestOffer.mockResolvedValue(refused("More than 3 machines need one that has run 0.4.1 for 10 minutes."));
    const user = userEvent.setup();
    const onRequested = open();
    await user.click(await screen.findByTestId("offer-pick-SN1"));
    await user.click(screen.getByTestId("button-request-offer"));
    expect(await screen.findByTestId("offer-error")).toHaveTextContent("More than 3 machines need one that has run 0.4.1 for 10 minutes.");
    expect(onRequested).not.toHaveBeenCalled();
  });
});

describe("App names", () => {
  beforeEach(() => {
    api.fetchReleases.mockResolvedValue(ok({ items: [release({ appName: "Acme Gym" })] }));
    api.fetchAllMachines.mockResolvedValue(ok([machine("SN1", { appVersionCode: 4, appVersionName: "0.4.1" })]));
  });

  it("shows the name under its version in the versions, waiting and machines tables", async () => {
    render(<AdminMachineApps />);
    const versions = await screen.findByTestId("row-release-4");
    expect(within(versions).getByTestId("app-name")).toHaveTextContent("Acme Gym");
    expect(within(await screen.findByTestId("row-pending-o1")).getByTestId("app-name")).toHaveTextContent("Acme Gym");
    expect(within(await screen.findByTestId("row-fleet-SN1")).getByTestId("app-name")).toHaveTextContent("Acme Gym");
  });

  it("shows nothing extra for a release without a name", async () => {
    api.fetchReleases.mockResolvedValue(ok({ items: [release()] }));
    render(<AdminMachineApps />);
    await screen.findByTestId("row-release-4");
    expect(screen.queryByTestId("app-name")).not.toBeInTheDocument();
  });

  it("names the app in the send dialog", async () => {
    render(<OfferDialog release={release({ appName: "Acme Gym" })} fleet={[]} onClose={vi.fn()} onRequested={vi.fn()} />);
    expect(await screen.findByText("Send Acme Gym 0.4.1 (4) to machines")).toBeInTheDocument();
  });

  it("changes the name from the versions table, starting from the current one", async () => {
    api.renameRelease.mockResolvedValue(ok({ release: release({ appName: "Beta Club" }) }));
    const user = userEvent.setup();
    render(<AdminMachineApps />);
    await user.click(await screen.findByTestId("rename-release-4"));
    const field = await screen.findByTestId("input-app-name");
    expect(field).toHaveValue("Acme Gym");
    await user.clear(field);
    await user.type(field, "  Beta Club ");
    await user.click(screen.getByTestId("button-save-app-name"));
    await waitFor(() => expect(api.renameRelease).toHaveBeenCalledWith(4, "Beta Club"));
    expect(await screen.findByTestId("apps-notice")).toHaveTextContent("App name for 0.4.1 (4) saved.");
    expect(api.fetchReleases).toHaveBeenCalledTimes(2);
  });

  it("shows the server's sentence when the name is refused", async () => {
    api.renameRelease.mockResolvedValue(refused("Refused.", { appName: "That name is already used." }));
    const user = userEvent.setup();
    render(<AdminMachineApps />);
    await user.click(await screen.findByTestId("rename-release-4"));
    await user.click(await screen.findByTestId("button-save-app-name"));
    expect(await screen.findByTestId("app-name-error")).toHaveTextContent("That name is already used.");
  });

  it("offers no way to rename to a view-only admin", async () => {
    api.viewer.current = viewer(VIEW);
    render(<AdminMachineApps />);
    await screen.findByTestId("row-release-4");
    expect(screen.queryByTestId("rename-release-4")).not.toBeInTheDocument();
  });
});

describe("Deleting a release", () => {
  it("asks first, then deletes it and reloads", async () => {
    api.deleteRelease.mockResolvedValue(ok({ deleted: true }));
    const user = userEvent.setup();
    render(<AdminMachineApps />);
    await user.click(await screen.findByTestId("delete-release-4"));
    expect(api.deleteRelease).not.toHaveBeenCalled();
    expect(await screen.findByText("Delete 0.4.1 (4)?")).toBeInTheDocument();
    await user.click(screen.getByTestId("delete-confirm-confirm"));
    await waitFor(() => expect(api.deleteRelease).toHaveBeenCalledWith(4));
    expect(await screen.findByTestId("apps-notice")).toHaveTextContent("0.4.1 (4) deleted.");
    expect(api.fetchReleases).toHaveBeenCalledTimes(2);
  });

  it("shows the server's sentence when it refuses", async () => {
    api.deleteRelease.mockResolvedValue({
      ok: false,
      error: { code: "conflict", message: "Conflict.", fieldErrors: { release: "A machine is running this version, or is downloading or installing it." } },
      issues: [],
    });
    const user = userEvent.setup();
    render(<AdminMachineApps />);
    await user.click(await screen.findByTestId("delete-release-4"));
    await user.click(await screen.findByTestId("delete-confirm-confirm"));
    expect(await screen.findByTestId("apps-error")).toHaveTextContent("A machine is running this version");
  });

  it("does nothing when cancelled", async () => {
    const user = userEvent.setup();
    render(<AdminMachineApps />);
    await user.click(await screen.findByTestId("delete-release-4"));
    await user.click(await screen.findByRole("button", { name: "Cancel" }));
    expect(api.deleteRelease).not.toHaveBeenCalled();
  });

  it("is not offered to a view-only admin", async () => {
    api.viewer.current = viewer(VIEW);
    render(<AdminMachineApps />);
    await screen.findByTestId("row-release-4");
    expect(screen.queryByTestId("delete-release-4")).not.toBeInTheDocument();
  });
});

describe("App versions schemas", () => {
  it("reads a missing app name as empty", () => {
    expect(releaseSchema.parse({ versionCode: 1, versionName: "0.1", size: 1 }).appName).toBe("");
    expect(releaseSchema.parse({ versionCode: 1, versionName: "0.1", size: 1, appName: "Acme" }).appName).toBe("Acme");
  });

  it("fills missing counts with zero", () => {
    expect(releaseSchema.parse({ versionCode: 1, versionName: "0.1", size: 1 }).counts).toEqual({ onIt: 0, offered: 0, downloading: 0, waiting: 0, failed: 0 });
  });

  it("refuses an offer in a state it does not know", () => {
    expect(offerSchema.safeParse({ id: "x", versionCode: 1, serials: [], state: "weird" }).success).toBe(false);
  });
});
