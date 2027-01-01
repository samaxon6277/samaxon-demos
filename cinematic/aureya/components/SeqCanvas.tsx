'use client';
import { useEffect, useRef } from 'react';

/* Scroll-controlled Flow film image sequence (FFmpeg WebP frames).
   Desktop 64 frames 960x540, mobile 40 portrait frames 480x853 (halki).
   Lerp toward scroll target = smooth forward AND reverse, zero jhatka.
   `range` maps a slice of the film progress to the full sequence. */
export default function SeqCanvas({ progress, range = [0, 1], label, className = '' }:
  { progress: React.RefObject<number>; range?: [number, number]; label: string; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high';
    // Framed 16/9 panel at every size: always the 960x540 desktop frames
    // (portrait mobile frames would be cropped/upscaled inside the panel).
    const dir = '/frames/film-d';
    const count = 64;
    const imgs: (HTMLImageElement | null)[] = Array(count).fill(null);
    const loaded: boolean[] = Array(count).fill(false);
    let cur = 0, drawn = -1, raf = 0, alive = true;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, canvas.clientWidth < 560 ? 1.75 : 1.25);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      drawn = -1;
    };
    const nearest = (want: number) => {
      if (loaded[want]) return want;
      for (let d = 1; d < count; d++) {
        if (want - d >= 0 && loaded[want - d]) return want - d;
        if (want + d < count && loaded[want + d]) return want + d;
      }
      return -1;
    };
    const draw = (idx: number) => {
      const img = imgs[idx]; if (!img) return;
      const cw = canvas.width, ch = canvas.height;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * s, h = img.naturalHeight * s;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      drawn = idx;
    };
    const tick = () => {
      if (!alive) return;
      const raw = progress.current ?? 0;
      const target = Math.min(1, Math.max(0, (raw - range[0]) / (range[1] - range[0])));
      cur += (target - cur) * 0.14;
      if (Math.abs(target - cur) < 0.0004) cur = target;
      const idx = nearest(Math.round(cur * (count - 1)));
      if (idx >= 0 && idx !== drawn) draw(idx);
      raf = requestAnimationFrame(tick);
    };
    let next = 0;
    const loadOne = (i: number) => new Promise<void>((res) => {
      const img = new Image(); img.decoding = 'async';
      img.onload = () => { imgs[i] = img; loaded[i] = true; res(); };
      img.onerror = () => res();
      img.src = `${dir}/frame-${String(i + 1).padStart(3, '0')}.webp`;
    });
    (async () => {
      await loadOne(0);
      const workers = Array.from({ length: 6 }, async () => {
        while (alive && next < count) { const i = ++next; if (i < count) await loadOne(i); }
      });
      await Promise.all(workers);
    })();
    resize();
    window.addEventListener('resize', resize);
    raf = requestAnimationFrame(tick);
    return () => { alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress]);
  return <canvas ref={canvasRef} className={`seq-canvas ${className}`} role="img" aria-label={label} />;
}
