"use client";

import { useEffect, useRef, useState } from "react";

type ModelViewerProps = {
  src: string;
  iosSrc?: string;
  alt: string;
  poster?: string;
};

type Status = "loading-lib" | "loading-model" | "ready" | "error";

export default function ModelViewer({
  src,
  iosSrc,
  alt,
  poster,
}: ModelViewerProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [status, setStatus] = useState<Status>("loading-lib");
  const [message, setMessage] = useState<string | null>(null);

  // @google/model-viewer touches browser globals (`self`) at module
  // evaluation time, which breaks Next.js SSR even in a client component.
  // Load it only once we're actually running in the browser, and surface
  // any failure directly in the UI (no dev tools available on a phone).
  useEffect(() => {
    let cancelled = false;
    import("@google/model-viewer")
      .then(() => {
        if (!cancelled) setStatus("loading-model");
      })
      .catch((err) => {
        if (!cancelled) {
          setStatus("error");
          setMessage(`Không tải được thư viện xem 3D: ${String(err)}`);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleError = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      setStatus("error");
      setMessage(`Lỗi tải mô hình 3D: ${JSON.stringify(detail)}`);
    };
    const handleLoad = () => setStatus("ready");

    el.addEventListener("error", handleError);
    el.addEventListener("load", handleLoad);
    return () => {
      el.removeEventListener("error", handleError);
      el.removeEventListener("load", handleLoad);
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <model-viewer
        ref={ref}
        src={src}
        ios-src={iosSrc}
        alt={alt}
        poster={poster}
        ar
        ar-modes="webxr scene-viewer quick-look"
        camera-controls
        auto-rotate
        shadow-intensity="1"
        style={{ width: "100%", height: "100%" }}
      >
        <button
          slot="ar-button"
          className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 px-5 py-2.5 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 transition-transform hover:scale-105 active:scale-95"
        >
          Xem trong không gian của bạn
        </button>
      </model-viewer>

      {status !== "ready" && (
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-3 bg-zinc-100/90 p-4 text-center text-sm backdrop-blur-sm dark:bg-zinc-900/90">
          {status === "error" ? (
            <span className="text-red-600 dark:text-red-400">{message}</span>
          ) : (
            <>
              <span className="h-6 w-6 animate-spin rounded-full border-2 border-zinc-300 border-t-indigo-500 dark:border-zinc-700 dark:border-t-indigo-400" />
              <span className="text-zinc-500 dark:text-zinc-400">
                Đang tải mô hình 3D…
              </span>
            </>
          )}
        </div>
      )}
    </div>
  );
}
