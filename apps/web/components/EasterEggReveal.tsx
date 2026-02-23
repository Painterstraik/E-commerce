"use client";

import { useEffect, useRef, useState } from "react";

const SECRET_SEQUENCE = [
  "arrowup",
  "arrowright",
  "arrowdown",
  "arrowleft"
] as const;
const EASTER_EGG_VIDEO_SRC = "/easter-egg.mp4";

export function EasterEggReveal() {
  const [visible, setVisible] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [needsManualPlay, setNeedsManualPlay] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const key = event.key.toLowerCase();
      const expected = SECRET_SEQUENCE[progressRef.current];

      if (key === expected) {
        progressRef.current += 1;

        if (progressRef.current === SECRET_SEQUENCE.length) {
          progressRef.current = 0;
          setVisible(true);
          setVideoOpen(true);
          setNeedsManualPlay(false);

          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }
          timeoutRef.current = setTimeout(() => {
            setVisible(false);
          }, 6000);
        }
        return;
      }

      progressRef.current = key === SECRET_SEQUENCE[0] ? 1 : 0;
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!videoOpen) {
      const video = videoRef.current;
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
      return;
    }

    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise) {
      playPromise.catch(() => {
        setNeedsManualPlay(true);
      });
    }
  }, [videoOpen]);

  function handleCloseVideo() {
    setVideoOpen(false);
    setNeedsManualPlay(false);
  }

  function handleManualPlay() {
    const video = videoRef.current;
    if (!video) return;
    video.play().then(() => setNeedsManualPlay(false)).catch(() => setNeedsManualPlay(true));
  }

  return (
    <>
      <div
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[70] -translate-x-1/2 transition-all duration-500 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
        aria-live="polite"
      >
        <div className="rounded-xl border border-primary/35 bg-white/95 px-5 py-3 text-center shadow-[0_10px_30px_rgba(15,23,42,0.18)] backdrop-blur">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-primary/80">
            Easter Egg Gefunden
          </p>
          <p className="mt-1 text-sm font-black text-ink">
            Erstellt von <span className="text-primary">JP-Projects</span>
          </p>
        </div>
      </div>
      {videoOpen && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/80 p-4">
          <div className="relative h-[92vh] w-[96vw] overflow-hidden rounded-2xl border border-white/15 bg-black shadow-[0_30px_80px_rgba(0,0,0,0.55)]">
            <button
              type="button"
              onClick={handleCloseVideo}
              className="absolute right-3 top-3 z-10 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white"
            >
              Schließen
            </button>
            <video
              ref={videoRef}
              src={EASTER_EGG_VIDEO_SRC}
              className="h-full w-full object-contain"
              controls
              playsInline
              preload="auto"
            />
            {needsManualPlay && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/55">
                <button
                  type="button"
                  onClick={handleManualPlay}
                  className="rounded-xl border border-white/30 bg-black/70 px-4 py-2 text-sm font-semibold text-white"
                >
                  Video mit Ton starten
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
