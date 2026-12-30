"use client";

import { useRef, useState } from "react";
import { clsx } from "clsx";

interface LoopVideoProps {
  src: string;
  poster: string;
  label: string;
  className?: string;
  /** Short note shown on the video, e.g. that it is an illustrative recreation. */
  note?: string;
}

/** Muted autoplay loop with a button to turn the sound on. */
export function LoopVideo({ src, poster, label, className, note }: LoopVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  function toggleSound() {
    const video = ref.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    if (!next) {
      video.currentTime = 0;
      void video.play();
    }
    setMuted(next);
  }

  return (
    <div className={clsx("relative overflow-hidden bg-navy-800", className)}>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={label}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-900/80 to-transparent" />
      {note && (
        <span className="absolute left-3 bottom-3 rounded-full bg-navy-900/70 px-3 py-1 text-[11px] font-medium text-white/85 backdrop-blur-sm">
          {note}
        </span>
      )}
      <button
        type="button"
        onClick={toggleSound}
        className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-navy-700 shadow hover:bg-white transition-colors"
        aria-pressed={!muted}
      >
        {muted ? (
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6" />
          </svg>
        ) : (
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5L6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14" />
          </svg>
        )}
        {muted ? "Activar sonido" : "Silenciar"}
      </button>
    </div>
  );
}
