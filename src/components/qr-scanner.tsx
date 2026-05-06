"use client";

import * as React from "react";
import { AlertCircle, Camera, RefreshCw, ScanLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { extractPearlIdFromScan } from "@/lib/qr-utils";

type ScannerStatus = "idle" | "loading" | "ready" | "error" | "unsupported";

interface QRScannerLabels {
  loading: string;
  scannerReady: string;
  permissionDenied: string;
  unavailable: string;
  invalidQR: string;
  retry: string;
  cameraHint: string;
  cameraSelectLabel: string;
  cameraSelectPlaceholder: string;
  toggleCamera: string;
}

interface QRScannerProps {
  onScan: (pearlId: string) => void;
  onError?: (message: string) => void;
  labels: QRScannerLabels;
}

interface CameraDevice {
  id: string;
  label: string;
}

function pickPreferredCamera(cameras: CameraDevice[]) {
  return cameras.find((camera) => /back|rear|environment/i.test(camera.label)) ?? cameras[0];
}

export function QRScanner({ onScan, onError, labels }: QRScannerProps) {
  const reactId = React.useId();
  const containerId = React.useMemo(() => `qr-reader-${reactId.replace(/[:]/g, "")}`, [reactId]);
  const scannerRef = React.useRef<any>(null);
  const lastInvalidAt = React.useRef(0);
  const [status, setStatus] = React.useState<ScannerStatus>("idle");
  const [message, setMessage] = React.useState<string>(labels.loading);
  const [restartKey, setRestartKey] = React.useState(0);
  const [cameras, setCameras] = React.useState<CameraDevice[]>([]);
  const [selectedCameraId, setSelectedCameraId] = React.useState<string | null>(null);

  const stopScanner = React.useCallback(async () => {
    const scanner = scannerRef.current;
    if (!scanner) {
      return;
    }

    scannerRef.current = null;

    try {
      await scanner.stop();
    } catch {
      // Scanner may already be stopped.
    }

    try {
      await scanner.clear();
    } catch {
      // Ignore clear errors during unmount/restart.
    }
  }, []);

  React.useEffect(() => {
    let cancelled = false;

    async function startScanner() {
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        setStatus("unsupported");
        setMessage(labels.unavailable);
        onError?.(labels.unavailable);
        return;
      }

      setStatus("loading");
      setMessage(labels.loading);

      try {
        const { Html5Qrcode, Html5QrcodeSupportedFormats } = await import("html5-qrcode");
        if (cancelled) {
          return;
        }

        const availableCameras = (await Html5Qrcode.getCameras()) as CameraDevice[];
        if (cancelled) {
          return;
        }

        if (!availableCameras.length) {
          setStatus("unsupported");
          setMessage(labels.unavailable);
          onError?.(labels.unavailable);
          return;
        }

        setCameras(availableCameras);

        const resolvedCameraId = selectedCameraId && availableCameras.some((camera) => camera.id === selectedCameraId)
          ? selectedCameraId
          : pickPreferredCamera(availableCameras)?.id;

        if (!resolvedCameraId) {
          setStatus("unsupported");
          setMessage(labels.unavailable);
          onError?.(labels.unavailable);
          return;
        }

        if (selectedCameraId !== resolvedCameraId) {
          setSelectedCameraId(resolvedCameraId);
          return;
        }

        const scanner = new Html5Qrcode(containerId, {
          formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
          verbose: false,
        });
        scannerRef.current = scanner;

        await scanner.start(
          resolvedCameraId,
          {
            fps: 10,
            qrbox: { width: 220, height: 220 },
            aspectRatio: 1,
          },
          async (decodedText: string) => {
            const pearlId = extractPearlIdFromScan(decodedText);

            if (!pearlId) {
              const now = Date.now();
              if (now - lastInvalidAt.current > 1500) {
                lastInvalidAt.current = now;
                setStatus("error");
                setMessage(labels.invalidQR);
                onError?.(labels.invalidQR);
              }
              return;
            }

            await stopScanner();
            onScan(pearlId);
          },
          () => {
            // Ignore scan misses to keep the UI quiet while scanning.
          }
        );

        if (!cancelled) {
          setStatus("ready");
          setMessage(labels.scannerReady);
        }
      } catch (error) {
        const nextMessage = error instanceof Error && /permission|NotAllowed/i.test(error.message)
          ? labels.permissionDenied
          : labels.unavailable;

        if (!cancelled) {
          setStatus("error");
          setMessage(nextMessage);
          onError?.(nextMessage);
        }
      }
    }

    void startScanner();

    return () => {
      cancelled = true;
      void stopScanner();
    };
  }, [containerId, labels.invalidQR, labels.loading, labels.permissionDenied, labels.scannerReady, labels.unavailable, onError, onScan, restartKey, selectedCameraId, stopScanner]);

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[2rem] border border-primary/10 bg-black shadow-2xl">
        <div className="relative min-h-[320px] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_45%),linear-gradient(180deg,#0f172a,#020617)]">
          <div
            id={containerId}
            className="min-h-[320px] [&>video]:min-h-[320px] [&>video]:w-full [&>video]:object-cover"
            role="region"
            aria-label="QR scanner video stream for pearl ID scanning"
            aria-live="polite"
          />
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-56 w-56 rounded-[2rem] border border-secondary/80 shadow-[0_0_0_9999px_rgba(2,6,23,0.35)]" />
          </div>
          <div className="pointer-events-none absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white backdrop-blur-sm">
            <ScanLine className="h-4 w-4 text-secondary" />
            {labels.cameraHint}
          </div>
        </div>
      </div>

      {cameras.length > 0 && (
        <div className="rounded-[1.5rem] border border-primary/10 bg-white px-5 py-4 shadow-sm">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div className="flex-1 space-y-2">
              <label htmlFor={`${containerId}-camera`} className="block text-xs font-bold uppercase tracking-[0.2em] text-primary/70">
                {labels.cameraSelectLabel}
              </label>
              <select
                id={`${containerId}-camera`}
                value={selectedCameraId ?? ""}
                onChange={(event) => {
                  setSelectedCameraId(event.target.value || null);
                  setStatus("idle");
                  setMessage(labels.loading);
                }}
                className="h-11 w-full rounded-2xl border border-primary/15 bg-background px-4 text-sm text-primary outline-none transition focus:border-primary/40 focus:ring-2 focus:ring-primary/30"
                aria-describedby={`${containerId}-camera-hint`}
              >
                <option value="">{labels.cameraSelectPlaceholder}</option>
                {cameras.map((camera, index) => (
                  <option key={camera.id} value={camera.id}>
                    {camera.label || `Camera ${index + 1}`}
                  </option>
                ))}
              </select>
              <small id={`${containerId}-camera-hint`} className="text-xs text-primary/60 font-light">
                {cameras.length > 1 ? `${cameras.length} cameras available. Use Space key or button to toggle.` : "Camera available"}
              </small>
            </div>

            {cameras.length > 1 && (
              <Button
                type="button"
                variant="outline"
                className="rounded-full border-primary/20 bg-white hover:bg-primary hover:text-white"
                aria-label={`${labels.toggleCamera} - keyboard shortcut: Space`}
                onClick={() => {
                  const currentIndex = cameras.findIndex((camera) => camera.id === selectedCameraId);
                  const nextIndex = currentIndex >= 0 ? (currentIndex + 1) % cameras.length : 0;
                  setSelectedCameraId(cameras[nextIndex]?.id ?? null);
                  setStatus("idle");
                  setMessage(labels.loading);
                }}
                onKeyDown={(e) => {
                  if (e.code === "Space") {
                    e.preventDefault();
                    (e.target as HTMLButtonElement).click();
                  }
                }}
              >
                {labels.toggleCamera}
              </Button>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] border border-primary/10 bg-primary/5 px-5 py-4 text-sm text-primary">
        <div
          className="flex items-center gap-3"
          role={status === "error" || status === "unsupported" ? "alert" : "status"}
          aria-live={status === "error" || status === "unsupported" ? "assertive" : "polite"}
        >
          {status === "error" || status === "unsupported" ? (
            <AlertCircle className="h-5 w-5 text-destructive" />
          ) : status === "ready" ? (
            <Camera className="h-5 w-5 text-secondary" />
          ) : (
            <RefreshCw className="h-5 w-5 animate-spin text-secondary" />
          )}
          <span className="font-light">{message}</span>
        </div>

        {(status === "error" || status === "unsupported") && (
          <Button
            type="button"
            variant="outline"
            className="rounded-full border-primary/20 bg-white hover:bg-primary hover:text-white"
            aria-label={labels.retry}
            onClick={() => {
              setStatus("idle");
              setMessage(labels.loading);
              setRestartKey((current) => current + 1);
            }}
          >
            {labels.retry}
          </Button>
        )}
      </div>
    </div>
  );
}