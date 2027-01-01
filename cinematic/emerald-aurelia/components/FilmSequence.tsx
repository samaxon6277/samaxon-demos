'use client';
import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-controlled image sequence built from the real Flow/Veo luxury-hotel
 * walkthrough video (FFmpeg -> WebP frames). Desktop: 96 frames @1280x720.
 * Mobile: 48 frames @640x360. The canvas lerps toward the scroll target so
 * forward AND reverse scrolling stay smooth with zero jhatka.
 */
export default function FilmSequence({ progress, active }: { progress: React.RefObject<number>; active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [loadedPct, setLoadedPct] = useState(0);
  const activeRef = useRef(active);
  activeRef.current = active;

  useEffect(() => {
    const canvas = canvasRef.current, wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext('2d');
    if (ctx) { ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; }
    if (!ctx) return;

    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const COUNT = isMobile ? 48 : 96;
    const dir = isMobile ? 'mobile' : 'desktop';
    const src = (i: number) => `/film/${dir}/${String(i + 1).padStart(3, '0')}.webp`;
    canvas.dataset.frameCount = String(COUNT);
    canvas.dataset.sequence = dir;

    const images: (HTMLImageElement | null)[] = new Array(COUNT).fill(null);
    let loaded = 0, disposed = false;

    const nearestLoaded = (idx: number) => {
      if (images[idx]) return images[idx];
      for (let d = 1; d < COUNT; d++) {
        if (idx - d >= 0 && images[idx - d]) return images[idx - d];
        if (idx + d < COUNT && images[idx + d]) return images[idx + d];
      }
      return null;
    };

    let cw = 0, ch = 0;
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 1.5);
      cw = Math.max(1, Math.round(r.width * dpr));
      ch = Math.max(1, Math.round(r.height * dpr));
      if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const draw = (frameFloat: number) => {
      const idx = Math.min(COUNT - 1, Math.max(0, Math.round(frameFloat)));
      const img = nearestLoaded(idx);
      if (!img || !cw) return;
      // cover-fit, centre-weighted slightly upward so chandeliers stay in frame on tall phones
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale, h = img.naturalHeight * scale;
      const x = (cw - w) / 2, y = (ch - h) * 0.42;
      ctx.drawImage(img, x, y, w, h);
      canvas.dataset.currentFrame = String(idx + 1);
    };

    // Preload: first frame first, then spread outward so early scroll is ready,
    // with limited concurrency to keep mobile smooth.
    const order: number[] = [0];
    for (let step = 8; step >= 1; step = Math.floor(step / 2)) {
      for (let i = step; i < COUNT; i += step * 2) if (!order.includes(i)) order.push(i);
      if (step === 1) break;
    }
    for (let i = 0; i < COUNT; i++) if (!order.includes(i)) order.push(i);

    let cursor = 0;
    const CONCURRENCY = isMobile ? 4 : 6;
    const pump = () => {
      if (disposed) return;
      while (cursor < order.length && (pump as any).inflight < CONCURRENCY) {
        const idx = order[cursor++];
        (pump as any).inflight++;
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          images[idx] = img; loaded++;
          canvas.dataset.loadedCount = String(loaded);
          setLoadedPct(Math.round((loaded / COUNT) * 100));
          (pump as any).inflight--; pump();
        };
        img.onerror = () => { (pump as any).inflight--; pump(); };
        img.src = src(idx);
      }
    };
    (pump as any).inflight = 0;
    pump();

    let current = 0, raf = 0, lastDrawn = -1;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (!activeRef.current && lastDrawn !== -1) return;
      const target = (progress.current || 0) * (COUNT - 1);
      current = reduced ? target : current + (target - current) * 0.14;
      if (Math.abs(target - current) < 0.01) current = target;
      const rounded = Math.round(current * 10);
      if (rounded !== lastDrawn || loaded === 1) { draw(current); lastDrawn = rounded; }
    };
    raf = requestAnimationFrame(tick);

    return () => { disposed = true; cancelAnimationFrame(raf); ro.disconnect(); };
  }, [progress]);

  return (
    <div ref={wrapRef} className="film-seq" aria-label="Luxury hotel walkthrough film, controlled by scrolling" role="img">
      <picture>
        <source media="(max-width: 768px)" srcSet="/film/mobile/001.webp" />
        <img className="film-poster" src="/film/desktop/001.webp" alt="Emerald Aurelia luxury hotel grand lobby with chandeliers and marble floor" fetchPriority="high" />
      </picture>
      <canvas ref={canvasRef} className="film-seq-canvas" data-testid="film-sequence" />
      {loadedPct < 100 && (
        <div className="film-loading" aria-hidden="true">
          <span>Loading film</span>
          <i><b style={{ width: `${loadedPct}%` }} /></i>
        </div>
      )}
    </div>
  );
}
