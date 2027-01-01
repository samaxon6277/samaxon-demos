'use client';
import { useEffect, useRef } from 'react';

/* Scroll-controlled Flow film image sequence (FFmpeg WebP frames).
   Source frames are 960x540 (16:9) on every device: the panel is 16:9 and
   capped near native width, so nothing is stretched full-screen and the
   subject is never cover-cropped (the old portrait mobile frames were
   cover-cropped into landscape, cutting the subject). Contain-fit inside
   the panel, DPR capped, lerp toward scroll target = smooth both ways. */
export default function SeqCanvas({ progress, range = [0, 1], label, className = '' }:
  { progress: React.RefObject<number>; range?: [number, number]; label: string; className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const dir = '/frames/film-d';
    const count = 64;
    const imgs: (HTMLImageElement | null)[] = Array(count).fill(null);
    const loaded: boolean[] = Array(count).fill(false);
    let cur = 0, drawn = -1, raf = 0, alive = true;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.min(1440, Math.round(canvas.clientWidth * dpr));
      canvas.height = Math.round(canvas.width * (canvas.clientHeight / Math.max(1, canvas.clientWidth)));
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
      ctx.clearRect(0, 0, cw, ch);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const s = Math.min(cw / img.naturalWidth, ch / img.naturalHeight);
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
  return (<>
    <img className="seq-poster" src="/frames/film-d/frame-001.webp" alt="" aria-hidden="true" />
    <canvas ref={canvasRef} className={`seq-canvas ${className}`} role="img" aria-label={label} />
  </>);
}
