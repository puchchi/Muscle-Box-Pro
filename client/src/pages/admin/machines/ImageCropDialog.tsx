"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { IconButton } from "./formBits";
import { MachineDialog } from "./MachinesUi";

export const CROP_VIEW_PX = 288;
const VIEW_MAX_PX = 360;
const MAX_OUTPUT_PX = 1600;
const MAX_BYTES = 2 * 1024 * 1024;
const KEY_STEP_PX = 12;

type Size = { width: number; height: number };
type Pos = { x: number; y: number };

export const coverScale = (natural: Size, view = CROP_VIEW_PX) => view / Math.min(natural.width, natural.height);

export const maxZoomFor = (natural: Size, minSide: number) => Math.max(1, Math.min(natural.width, natural.height) / minSide);

export function clampOffset(offset: Pos, natural: Size, scale: number, view = CROP_VIEW_PX): Pos {
  const minX = Math.min(0, view - natural.width * scale);
  const minY = Math.min(0, view - natural.height * scale);
  return { x: Math.min(0, Math.max(minX, offset.x)), y: Math.min(0, Math.max(minY, offset.y)) };
}

export const cropRegion = (offset: Pos, scale: number, view = CROP_VIEW_PX) => ({
  x: Math.max(0, -offset.x / scale),
  y: Math.max(0, -offset.y / scale),
  size: view / scale,
});

const centred = (natural: Size, scale: number, view = CROP_VIEW_PX): Pos => ({
  x: (view - natural.width * scale) / 2,
  y: (view - natural.height * scale) / 2,
});

function toBlob(canvas: HTMLCanvasElement, type: string, quality: number): Promise<Blob | null> {
  return new Promise((resolve) => canvas.toBlob(resolve, type, quality));
}

export async function encodeCrop(
  img: HTMLImageElement,
  region: { x: number; y: number; size: number },
  source: { name: string; type: string },
  minSide: number,
): Promise<File | null> {
  let side = Math.min(Math.round(region.size), MAX_OUTPUT_PX);
  let type = source.type === "image/png" ? "image/png" : "image/jpeg";
  let quality = 0.92;
  for (let attempt = 0; attempt < 6; attempt++) {
    const canvas = document.createElement("canvas");
    canvas.width = side;
    canvas.height = side;
    const context = canvas.getContext("2d");
    if (!context) return null;
    if (type === "image/jpeg") {
      context.fillStyle = "#fff";
      context.fillRect(0, 0, side, side);
    }
    context.drawImage(img, region.x, region.y, region.size, region.size, 0, 0, side, side);
    const blob = await toBlob(canvas, type, quality);
    if (!blob) return null;
    if (blob.size <= MAX_BYTES) {
      const base = source.name.replace(/\.[^.]+$/, "") || "picture";
      return new File([blob], `${base}.${type === "image/png" ? "png" : "jpg"}`, { type });
    }
    if (type === "image/png") type = "image/jpeg";
    else {
      quality = Math.max(0.6, quality - 0.1);
      side = Math.max(minSide, Math.round(side * 0.85));
    }
  }
  return null;
}

export function ImageCropDialog({
  file,
  minSide,
  onCancel,
  onCropped,
}: {
  file: File;
  minSide: number;
  onCancel: () => void;
  onCropped: (file: File) => void;
}) {
  const [view] = useState(() => Math.max(240, Math.min(VIEW_MAX_PX, window.innerWidth - 96)));
  const [src, setSrc] = useState<string | null>(null);
  const [natural, setNatural] = useState<Size | null>(null);
  const [failed, setFailed] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState<Pos>({ x: 0, y: 0 });
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const image = useRef<HTMLImageElement>(null);
  const drag = useRef<{ from: Pos; start: Pos } | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const tooSmall = natural !== null && Math.min(natural.width, natural.height) < minSide;
  const maxZoom = natural ? maxZoomFor(natural, minSide) : 1;
  const scale = natural ? coverScale(natural, view) * zoom : 1;
  const outputPx = natural ? Math.min(Math.round(view / scale), MAX_OUTPUT_PX) : 0;

  function onLoad(event: React.SyntheticEvent<HTMLImageElement>) {
    const size = { width: event.currentTarget.naturalWidth, height: event.currentTarget.naturalHeight };
    setNatural(size);
    setOffset(centred(size, coverScale(size, view), view));
  }

  function changeZoom(requested: number) {
    if (!natural) return;
    const next = Math.min(maxZoom, Math.max(1, requested));
    const nextScale = coverScale(natural, view) * next;
    const centre = { x: (view / 2 - offset.x) / scale, y: (view / 2 - offset.y) / scale };
    setZoom(next);
    setOffset(clampOffset({ x: view / 2 - centre.x * nextScale, y: view / 2 - centre.y * nextScale }, natural, nextScale, view));
  }

  function moveBy(dx: number, dy: number) {
    if (natural) setOffset((o) => clampOffset({ x: o.x + dx, y: o.y + dy }, natural, scale, view));
  }

  function reset() {
    if (!natural) return;
    setZoom(1);
    setOffset(centred(natural, coverScale(natural, view), view));
  }

  async function confirm() {
    if (!natural || !image.current) return;
    setBusy(true);
    setProblem(null);
    const cropped = await encodeCrop(image.current, cropRegion(offset, scale, view), file, minSide);
    setBusy(false);
    if (!cropped) {
      setProblem("The picture could not be cropped. Try another one.");
      return;
    }
    onCropped(cropped);
  }

  const canZoom = natural !== null && maxZoom > 1;

  return (
    <MachineDialog
      open
      onClose={onCancel}
      title="Crop picture"
      description="Drag to position, zoom to fit. Saved as a square."
      testId="crop-dialog"
      footer={
        <>
          <Button type="button" variant="outline" onClick={onCancel} className="h-10 rounded-xl cursor-pointer pointer-coarse:h-11" data-testid="button-crop-cancel">
            Cancel
          </Button>
          <Button
            type="button"
            onClick={confirm}
            disabled={!natural || tooSmall || busy || failed}
            className="h-10 rounded-xl cursor-pointer pointer-coarse:h-11"
            data-testid="button-crop-confirm"
          >
            {busy ? "Cropping…" : "Use picture"}
          </Button>
        </>
      }
    >
      <div className="flex flex-col items-center gap-4">
        <div
          role="group"
          tabIndex={0}
          aria-label="Crop area. Drag the picture, or use the arrow keys, to move it. Plus and minus zoom."
          className="relative touch-none select-none overflow-hidden rounded-lg border border-border bg-black cursor-grab active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          style={{ width: view, height: view }}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = { from: { x: event.clientX, y: event.clientY }, start: offset };
          }}
          onPointerMove={(event) => {
            const d = drag.current;
            if (!d || !natural) return;
            setOffset(clampOffset({ x: d.start.x + event.clientX - d.from.x, y: d.start.y + event.clientY - d.from.y }, natural, scale, view));
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
          onKeyDown={(event) => {
            if (event.key === "+" || event.key === "=") return void (event.preventDefault(), changeZoom(zoom + 0.25));
            if (event.key === "-") return void (event.preventDefault(), changeZoom(zoom - 0.25));
            const step = { ArrowLeft: [KEY_STEP_PX, 0], ArrowRight: [-KEY_STEP_PX, 0], ArrowUp: [0, KEY_STEP_PX], ArrowDown: [0, -KEY_STEP_PX] }[event.key];
            if (!step) return;
            event.preventDefault();
            moveBy(step[0]!, step[1]!);
          }}
          data-testid="crop-area"
        >
          {src && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              ref={image}
              src={src}
              alt=""
              draggable={false}
              onLoad={onLoad}
              onError={() => setFailed(true)}
              className="absolute left-0 top-0 max-w-none"
              style={
                natural
                  ? { width: natural.width * scale, height: natural.height * scale, transform: `translate(${offset.x}px, ${offset.y}px)` }
                  : { visibility: "hidden" }
              }
              data-testid="crop-image"
            />
          )}
          {!natural && !failed && <span className="absolute inset-0 grid place-items-center text-sm text-muted-foreground">Loading…</span>}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <span className="absolute inset-y-0 left-1/3 w-px bg-white/30" />
            <span className="absolute inset-y-0 left-2/3 w-px bg-white/30" />
            <span className="absolute inset-x-0 top-1/3 h-px bg-white/30" />
            <span className="absolute inset-x-0 top-2/3 h-px bg-white/30" />
          </div>
        </div>

        <div className="flex w-full items-center gap-1" style={{ maxWidth: view }}>
          <IconButton label="Zoom out" disabled={!canZoom || zoom <= 1} onClick={() => changeZoom(zoom - 0.25)} testId="crop-zoom-out">
            <ZoomOut className="h-4 w-4" />
          </IconButton>
          <input
            type="range"
            min={1}
            max={maxZoom}
            step={0.01}
            value={zoom}
            aria-label="Zoom"
            disabled={!canZoom}
            onChange={(event) => changeZoom(Number(event.target.value))}
            className="h-6 min-w-0 flex-1 cursor-pointer accent-primary disabled:cursor-not-allowed [color-scheme:dark]"
            data-testid="crop-zoom"
          />
          <IconButton label="Zoom in" disabled={!canZoom || zoom >= maxZoom} onClick={() => changeZoom(zoom + 0.25)} testId="crop-zoom-in">
            <ZoomIn className="h-4 w-4" />
          </IconButton>
        </div>

        <div className="flex w-full items-center justify-between text-xs text-muted-foreground" style={{ maxWidth: view }}>
          <span aria-live="polite" data-testid="crop-output">
            {natural && !tooSmall ? `Saved at ${outputPx} × ${outputPx} px` : "\u00a0"}
          </span>
          <button
            type="button"
            onClick={reset}
            disabled={!natural}
            className="rounded-md px-2 py-1.5 font-semibold text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 pointer-coarse:min-h-11"
            data-testid="crop-reset"
          >
            Reset
          </button>
        </div>

        {failed && (
          <p className="text-sm text-rose-300" role="alert">
            This isn&apos;t a PNG or JPG picture.
          </p>
        )}
        {tooSmall && natural && (
          <p className="text-sm text-rose-300" role="alert" data-testid="crop-too-small">
            The picture must be at least {minSide}×{minSide} px. This one is {natural.width}×{natural.height} px.
          </p>
        )}
        {problem && (
          <p className="text-sm text-rose-300" role="alert">
            {problem}
          </p>
        )}
      </div>
    </MachineDialog>
  );
}

export function useCropper(minSide = 420) {
  const [pending, setPending] = useState<{ file: File; resolve: (file: File | null) => void } | null>(null);
  const crop = useCallback((file: File) => new Promise<File | null>((resolve) => setPending({ file, resolve })), []);
  const done = (result: File | null) => {
    pending?.resolve(result);
    setPending(null);
  };
  const dialog = pending ? <ImageCropDialog key={pending.file.name + pending.file.size} file={pending.file} minSide={minSide} onCancel={() => done(null)} onCropped={done} /> : null;
  return { crop, dialog };
}
