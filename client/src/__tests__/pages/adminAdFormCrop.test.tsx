import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

const { mockCrop, mockUpload, mockSize } = vi.hoisted(() => ({ mockCrop: vi.fn(), mockUpload: vi.fn(), mockSize: vi.fn() }));
vi.mock("@/lib/adminMachineApi", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/adminMachineApi")>()),
  uploadMachineFile: mockUpload,
}));
vi.mock("@/pages/admin/machines/ImageCropDialog", () => ({ useCropper: () => ({ crop: mockCrop, dialog: null }) }));
vi.mock("@/pages/admin/machines/mediaBits", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/pages/admin/machines/mediaBits")>()),
  pictureSizeOf: mockSize,
  precheckMedia: vi.fn(async () => null),
}));

import { AdForm } from "@/pages/admin/machines/AdForm";

const picture = new File(["x"], "offer.png", { type: "image/png" });
const cropped = new File(["y"], "offer-cropped.png", { type: "image/png" });

async function choose(file: File) {
  render(<AdForm ad={null} submitLabel="Add" onSubmit={vi.fn()} onSaved={vi.fn()} />);
  await userEvent.setup().upload(screen.getByTestId("button-ad-file-input"), file);
}

describe("ad picture of the wrong size", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    URL.createObjectURL = vi.fn(() => "blob:ad");
    URL.revokeObjectURL = vi.fn();
    mockUpload.mockResolvedValue({ ok: true, data: { url: "https://cdn/ad.png", path: "ads/ad.png", fileName: "offer-cropped.png", md5: "m", size: 9 } });
  });

  it("opens the crop and uploads what comes back", async () => {
    mockSize.mockResolvedValue({ width: 1080, height: 1470 });
    mockCrop.mockResolvedValue(cropped);
    await choose(picture);
    await waitFor(() => expect(mockUpload).toHaveBeenCalledWith("ad", cropped));
    expect(mockCrop).toHaveBeenCalledWith(picture);
  });

  it("uploads nothing when the crop is cancelled", async () => {
    mockSize.mockResolvedValue({ width: 1080, height: 1470 });
    mockCrop.mockResolvedValue(null);
    await choose(picture);
    await waitFor(() => expect(mockCrop).toHaveBeenCalled());
    expect(mockUpload).not.toHaveBeenCalled();
  });

  it("skips the crop for a picture that is already 1080×1920", async () => {
    mockSize.mockResolvedValue({ width: 1080, height: 1920 });
    await choose(picture);
    await waitFor(() => expect(mockUpload).toHaveBeenCalledWith("ad", picture));
    expect(mockCrop).not.toHaveBeenCalled();
  });
});
