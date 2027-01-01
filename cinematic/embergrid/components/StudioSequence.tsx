"use client";
import { useEffect, useRef } from "react";
import { film } from "@/lib/film";

// Scroll-controlled image sequence of the architecture studio film.
// Frames are WebP stills extracted from the Flow video with FFmpeg.
// A damped progress value + crossfade between neighbouring frames keeps
// forward and reverse scroll equally smooth — no jumps, no stutter.
export const FRAME_COUNT = { desktop: 96, mobile: 72 } as const;

export default function StudioSequence({
  mobile,
  onProgress,
}: {
  mobile: boolean;
  onProgress: (loaded: number, total: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(onProgress);
  progressRef.current = onProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const total = mobile ? FRAME_COUNT.mobile : FRAME_COUNT.desktop;
    const dir = mobile ? "mobile" : "desktop";
    const images: (HTMLImageElement | null)[] = new Array(total).fill(null);
    let loaded = 0;
    let alive = true;
    let raf = 0;
    let current = film.target;
    let lastDrawn = -1;
    let lastTime = performance.now();

    // Preload in order so the opening of the glide is ready first;
    // the rest stream in behind the loader.
    for (let i = 0; i < total; i++) {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        if (!alive) return;
        images[i] = img;
        loaded += 1;
        progressRef.current(loaded, total);
      };
      img.onerror = () => {
        if (!alive) return;
        loaded += 1;
        progressRef.current(loaded, total);
      };
      img.src = `/frames/${dir}/f-${String(i + 1).padStart(3, "0")}.webp`;
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      // Backing store capped at native frame width (1280 desktop / 486
      // mobile portrait) so the panel never stretches the 720p source.
      const bw = Math.min(Math.round(w * dpr), mobile ? 486 : 1280);
      canvas.width = bw;
      canvas.height = Math.round(bw * (h / w));
      lastDrawn = -1; // force redraw at the new size
    };
    resize();
    window.addEventListener("resize", resize);

    const nearestLoaded = (idx: number): HTMLImageElement | null => {
      if (images[idx]) return images[idx];
      for (let d = 1; d < total; d++) {
        if (idx - d >= 0 && images[idx - d]) return images[idx - d];
        if (idx + d < total && images[idx + d]) return images[idx + d];
      }
      return null;
    };

    const drawCover = (img: HTMLImageElement, alpha: number) => {
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      if (!alive) return;
      raf = requestAnimationFrame(tick);
      const dt = Math.min(64, now - lastTime);
      lastTime = now;
      // Frame-rate independent damping toward the scroll target.
      const k = 1 - Math.pow(0.0006, dt / 1000);
      current += (film.target - current) * k;
      if (Math.abs(film.target - current) < 0.00004) current = film.target;

      const pos = current * (total - 1);
      if (Math.abs(pos - lastDrawn) < 0.002 && lastDrawn >= 0) return;
      const base = Math.floor(pos);
      const frac = pos - base;
      const imgA = nearestLoaded(base);
      if (!imgA) return;
      lastDrawn = pos;
      ctx.fillStyle = "#0a0503";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      drawCover(imgA, 1);
      if (frac > 0.01 && base + 1 < total) {
        const imgB = nearestLoaded(base + 1);
        if (imgB && imgB !== imgA) drawCover(imgB, frac);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [mobile]);

  return (
    <>
      {/* Poster frame paints instantly; the canvas takes over on top. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="film-poster"
        src={`/frames/${mobile ? "mobile" : "desktop"}/f-001.webp`}
        alt=""
        aria-hidden="true"
      />
      <canvas ref={canvasRef} className="film-sequence" aria-hidden="true" />
    </>
  );
}
