import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  clampOffset,
  coverScale,
  CROP_VIEW_PX,
  cropRegion,
  ImageCropDialog,
  maxZoomFor,
} from "@/pages/admin/machines/ImageCropDialog";

describe("crop geometry", () => {
  const natural = { width: 960, height: 1280 };

  it("scales the short side to the crop area, and never lets the picture leave a gap", () => {
    const scale = coverScale(natural);
    expect(scale).toBeCloseTo(0.3);
    expect(clampOffset({ x: 40, y: -200 }, natural, scale)).toEqual({ x: 0, y: CROP_VIEW_PX - 1280 * scale });
    expect(clampOffset({ x: -10, y: 30 }, natural, scale)).toEqual({ x: 0, y: 0 });
  });

  it("reads the crop back in source pixels", () => {
    expect(cropRegion({ x: 0, y: -30 }, 0.3)).toMatchObject({ x: 0, size: 960 });
    expect(cropRegion({ x: 0, y: -30 }, 0.3).y).toBeCloseTo(100);
  });

  it("stops zooming where the crop would fall below the smallest allowed picture", () => {
    expect(maxZoomFor(natural, 420)).toBeCloseTo(960 / 420);
    expect(maxZoomFor({ width: 300, height: 300 }, 420)).toBe(1);
  });
});

describe("ImageCropDialog", () => {
  const drawImage = vi.fn();
  const file = new File(["x"], "shake.jpeg", { type: "image/jpeg" });

  beforeEach(() => {
    vi.clearAllMocks();
    URL.createObjectURL = vi.fn(() => "blob:shake");
    URL.revokeObjectURL = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({ fillRect: vi.fn(), drawImage, fillStyle: "" } as unknown as CanvasRenderingContext2D);
    HTMLCanvasElement.prototype.toBlob = function (callback: BlobCallback) {
      callback(new Blob(["cropped"], { type: "image/jpeg" }));
    };
  });

  afterEach(() => vi.restoreAllMocks());

  const open = async (width: number, height: number, onCropped = vi.fn(), onCancel = vi.fn()) => {
    render(<ImageCropDialog file={file} minSide={420} onCancel={onCancel} onCropped={onCropped} />);
    const img = await screen.findByTestId("crop-image");
    Object.defineProperty(img, "naturalWidth", { value: width });
    Object.defineProperty(img, "naturalHeight", { value: height });
    fireEvent.load(img);
    return { img, onCropped, onCancel };
  };

  it("crops the centre square of a tall picture and hands back a square JPG", async () => {
    const { img, onCropped } = await open(960, 1280);
    await userEvent.setup().click(screen.getByTestId("button-crop-confirm"));
    await waitFor(() => expect(onCropped).toHaveBeenCalled());

    const [, sx, sy, sw, sh, dx, dy, dw, dh] = drawImage.mock.calls[0]!;
    expect(drawImage.mock.calls[0]![0]).toBe(img);
    expect([sx, sw, sh, dx, dy, dw, dh]).toEqual([0, 960, 960, 0, 0, 960, 960]);
    expect(sy).toBeCloseTo(160);
    const result = onCropped.mock.calls[0]![0] as File;
    expect(result.name).toBe("shake.jpg");
    expect(result.type).toBe("image/jpeg");
  });

  it("moves the crop with the arrow keys", async () => {
    const { onCropped } = await open(960, 1280);
    fireEvent.keyDown(screen.getByTestId("crop-area"), { key: "ArrowDown" });
    await userEvent.setup().click(screen.getByTestId("button-crop-confirm"));
    await waitFor(() => expect(onCropped).toHaveBeenCalled());
    expect(drawImage.mock.calls[0]![2]).toBeCloseTo(192);
  });

  it("zooms in on the centre", async () => {
    const { onCropped } = await open(960, 960);
    fireEvent.change(screen.getByTestId("crop-zoom"), { target: { value: "2" } });
    await userEvent.setup().click(screen.getByTestId("button-crop-confirm"));
    await waitFor(() => expect(onCropped).toHaveBeenCalled());
    const [, sx, sy, sw] = drawImage.mock.calls[0]!;
    expect(sw).toBeCloseTo(480);
    expect(sx).toBeCloseTo(240);
    expect(sy).toBeCloseTo(240);
  });

  it("zooms with the buttons, says what size it will save, and resets", async () => {
    const user = userEvent.setup();
    const { onCropped } = await open(960, 960);
    expect(screen.getByTestId("crop-output")).toHaveTextContent("Saved at 960 × 960 px");
    await user.click(screen.getByTestId("crop-zoom-in"));
    await user.click(screen.getByTestId("crop-zoom-in"));
    expect(screen.getByTestId("crop-output")).toHaveTextContent("Saved at 640 × 640 px");
    await user.click(screen.getByTestId("crop-reset"));
    expect(screen.getByTestId("crop-output")).toHaveTextContent("Saved at 960 × 960 px");
    expect(screen.getByTestId("crop-zoom-out")).toBeDisabled();
    await user.click(screen.getByTestId("button-crop-confirm"));
    await waitFor(() => expect(onCropped).toHaveBeenCalled());
  });

  it("refuses a picture smaller than the minimum and cannot be confirmed", async () => {
    await open(300, 300);
    expect(await screen.findByTestId("crop-too-small")).toHaveTextContent("at least 420×420 px. This one is 300×300 px");
    expect(screen.getByTestId("button-crop-confirm")).toBeDisabled();
  });

  it("can be cancelled", async () => {
    const { onCancel, onCropped } = await open(960, 960);
    await userEvent.setup().click(screen.getByTestId("button-crop-cancel"));
    expect(onCancel).toHaveBeenCalled();
    expect(onCropped).not.toHaveBeenCalled();
  });
});
