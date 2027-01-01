"use client";
import { useEffect, useRef } from "react";
import { film } from "@/lib/film";

// Realistic Earth: scroll-controlled image sequence extracted (FFmpeg, WebP)
// from the Google Flow orbit video. No code-drawn planet. Canvas draws the
// frame for the current scroll progress with eased interpolation, so reverse
// scrolling plays the orbit backwards smoothly. Mobile loads a lighter set.
export const FRAME_COUNT = 96;

export default function EarthSequence({ onProgress }: { onProgress?: (loaded: number, total: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressCb = useRef(onProgress);
  progressCb.current = onProgress;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const mobile = window.matchMedia("(max-width: 820px)").matches;
    const dir = mobile ? "mobile" : "desktop";
    const images: HTMLImageElement[] = new Array(FRAME_COUNT);
    const ready: boolean[] = new Array(FRAME_COUNT).fill(false);
    let loaded = 0;
    let raf = 0;
    let current = 0; // eased frame position (float)
    let lastDrawn = -1;
    let destroyed = false;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      // Backing store never exceeds the native 1280x720 (640x360 mobile)
      // frame, so the panel downscales instead of stretching 720p.
      const maxW = mobile ? 640 : 1280;
      const bw = Math.min(Math.round(canvas.clientWidth * dpr), maxW);
      canvas.width = bw;
      canvas.height = Math.round(bw * (canvas.clientHeight / canvas.clientWidth));
      lastDrawn = -1;
    };
    resize();
    window.addEventListener("resize", resize);

    // Nearest loaded frame at or before idx, else first loaded after it.
    const pick = (idx: number): HTMLImageElement | null => {
      for (let i = idx; i >= 0; i--) if (ready[i]) return images[i];
      for (let i = idx + 1; i < FRAME_COUNT; i++) if (ready[i]) return images[i];
      return null;
    };

    const draw = (idx: number) => {
      const img = pick(idx);
      if (!img || !img.naturalWidth) return;
      const cw = canvas.width, ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      // Sci-fi HUD tint: deepens with progress, keeps text readable.
      const p = film.progress;
      const grad = ctx.createLinearGradient(0, 0, 0, ch);
      grad.addColorStop(0, "rgba(0,0,0,0.10)");
      grad.addColorStop(0.35, "rgba(0,0,0,0)");
      grad.addColorStop(0.72, "rgba(0,0,0,0)");
      grad.addColorStop(1, `rgba(0,0,0,${0.10 + p * 0.06})`);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, cw, ch);
      if (!film.firstFrame) film.firstFrame = true;
    };

    const tick = () => {
      if (destroyed) return;
      const target = film.progress * (FRAME_COUNT - 1);
      // Ease toward target: smooth both directions, no jhatka on reverse.
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.01) current = target;
      const idx = Math.round(current);
      if (idx !== lastDrawn) { draw(idx); lastDrawn = idx; }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    // Load first frame immediately, then the rest in order (priority wave).
    const loadOne = (i: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          images[i] = img; ready[i] = true; loaded++;
          progressCb.current?.(loaded, FRAME_COUNT);
          if (i === 0) { film.textureReady = true; lastDrawn = -1; }
          resolve();
        };
        img.onerror = () => { loaded++; progressCb.current?.(loaded, FRAME_COUNT); resolve(); };
        img.src = `/frames/${dir}/f-${String(i + 1).padStart(3, "0")}.webp`;
      });

    (async () => {
      await loadOne(0);
      // Strided passes so a coarse sequence exists early, then fills in.
      const order: number[] = [];
      for (const step of [8, 4, 2, 1]) {
        for (let i = step; i < FRAME_COUNT; i += step * 2) if (!order.includes(i)) order.push(i);
      }
      for (let i = 1; i < FRAME_COUNT; i++) if (!order.includes(i)) order.push(i);
      const CONCURRENCY = mobile ? 4 : 8;
      let cursor = 0;
      const workers = Array.from({ length: CONCURRENCY }, async () => {
        while (cursor < order.length && !destroyed) await loadOne(order[cursor++]);
      });
      await Promise.all(workers);
    })();

    return () => {
      destroyed = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="earth-canvas" aria-label="Realistic Earth from orbit with satellites and debris tracks" role="img" />;
}
