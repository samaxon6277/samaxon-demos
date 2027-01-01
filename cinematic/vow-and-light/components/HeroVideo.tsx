'use client';
import { useEffect, useRef, useState } from 'react';

/* Full-screen hero film: the real video file, playing smooth at its own
   speed (autoplay, muted, loop). No frame-sequence scrub. Poster shows
   instantly, video fades in when ready. Scroll only adds a gentle
   scale/parallax and fades the copy — playback is never scrubbed. */
export default function HeroVideo({ label }: { label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (v.readyState >= 3) setReady(true);
    const onReady = () => setReady(true);
    v.addEventListener('canplay', onReady);
    v.addEventListener('playing', onReady);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { v.pause(); v.removeAttribute('autoplay'); return; }
    const hero = v.closest('.fs-hero') as HTMLElement | null;
    const copy = hero?.querySelector<HTMLElement>('.fs-copy');
    const cue = hero?.querySelector<HTMLElement>('.fs-scrollcue');
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const h = window.innerHeight || 1;
        const p = Math.min(1, Math.max(0, window.scrollY / h));
        v.style.transform = `scale(${1.05 + p * 0.07}) translateY(${p * 30}px)`;
        if (copy) {
          copy.style.opacity = String(Math.max(0, 1 - p * 1.85));
          copy.style.transform = `translateY(${p * -52}px)`;
          copy.style.pointerEvents = p > 0.35 ? 'none' : '';
        }
        if (cue) cue.style.opacity = String(Math.max(0, 1 - p * 3));
        if (p >= 1) { if (!v.paused) v.pause(); }
        else if (v.paused) v.play().catch(() => {});
      });
    };
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) v.pause();
      else if (window.scrollY < window.innerHeight) v.play().catch(() => {});
    }, { threshold: 0.02 });
    io.observe(v);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    v.play().catch(() => {});
    return () => { v.removeEventListener('canplay', onReady); v.removeEventListener('playing', onReady); io.disconnect(); window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <img className="fs-poster" src="/film/poster.jpg" alt="" aria-hidden="true" />
      <video
        ref={ref}
        className={`fs-video${ready ? ' ready' : ''}`}
        src="/film/hero.mp4"
        poster="/film/poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label={label}
        onCanPlay={() => setReady(true)}
      />
      <div className="fs-scrim" aria-hidden="true" />
      <div className="fs-grain" aria-hidden="true" />
    </>
  );
}
