"use client";

import { useEffect, useRef, useState } from "react";

type ModelViewerProps = {
  src: string;
  iosSrc?: string;
  alt: string;
  poster?: string;
};

type Status = "loading-lib" | "loading-model" | "ready" | "error";

// Mobile networks (hotspot, weak wifi) drop requests often enough that a
// single failed fetch shouldn't be the end of it — retry a couple of times
// automatically before asking the person to tap a button.
const MAX_AUTO_RETRIES = 2;
const AUTO_RETRY_DELAY_MS = 1500;

export default function ModelViewer({
  src,
  iosSrc,
  alt,
  poster,
}: ModelViewerProps) {
  const ref = useRef<HTMLElement | null>(null);
  // Bumping `attempt` remounts the <model-viewer> element (via `key`) and
  // reruns both effects below, so it doubles as the retry trigger.
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState<Status>("loading-lib");
  const [message, setMessage] = useState<string | null>(null);

  const handleRetry = () => {
    setStatus("loading-lib");
    setMessage(null);
    setAttempt((a) => a + 1);
  };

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
        if (cancelled) return;
        if (attempt < MAX_AUTO_RETRIES) {
          setTimeout(() => {
            if (!cancelled) {
              setStatus("loading-lib");
              setAttempt((a) => a + 1);
            }
          }, AUTO_RETRY_DELAY_MS);
        } else {
          setStatus("error");
          setMessage(`Không tải được thư viện xem 3D: ${String(err)}`);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [attempt]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const handleError = (event: Event) => {
      const detail = (event as CustomEvent).detail;
      if (attempt < MAX_AUTO_RETRIES) {
        setTimeout(() => {
          setStatus("loading-lib");
          setAttempt((a) => a + 1);
        }, AUTO_RETRY_DELAY_MS);
      } else {
        setStatus("error");
        setMessage(`Lỗi tải mô hình 3D: ${JSON.stringify(detail)}`);
      }
    };
    const handleLoad = () => setStatus("ready");

    el.addEventListener("error", handleError);
    el.addEventListener("load", handleLoad);
    return () => {
      el.removeEventListener("error", handleError);
      el.removeEventListener("load", handleLoad);
    };
  }, [attempt]);

  return (
    <div className="relative h-full w-full">
      <model-viewer
        key={attempt}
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
            <>
              <span className="text-red-600 dark:text-red-400">{message}</span>
              <button
                type="button"
                onClick={handleRetry}
                className="pointer-events-auto rounded-full bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition-transform hover:scale-105 active:scale-95 dark:bg-white dark:text-zinc-950"
              >
                Thử lại
              </button>
            </>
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
