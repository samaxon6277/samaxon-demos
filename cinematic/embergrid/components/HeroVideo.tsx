'use client';
import { useEffect, useRef, useState } from 'react';

/* Full-screen hero film: the real video file, playing smooth at its own
   speed in a loop — no frame-sequence scrubbing anywhere. Poster paints
   first, video fades in when it can play. Pauses when scrolled past or
   tab hidden; reduced-motion visitors keep the poster. */
export default function HeroVideo({ label }: { label: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const wrap = wrapRef.current;
    if (!video || !wrap) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { video.pause(); video.removeAttribute('autoplay'); return; }
    // canplay may fire before hydration attaches React handlers — check state too
    const markReady = () => setReady(true);
    if (video.readyState >= 3) markReady();
    video.addEventListener('canplay', markReady);
    video.addEventListener('playing', markReady);

    const tryPlay = () => { video.play().catch(() => {}); };
    tryPlay();

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        const vh = window.innerHeight || 1;
        const p = Math.min(1, Math.max(0, y / vh));
        // gentle parallax: film drifts slower than the page, copy lifts away
        wrap.style.transform = `translateY(${y * 0.22}px) scale(${1.04 + p * 0.05})`;
        const copy = document.querySelector<HTMLElement>('[data-hero-fade]');
        if (copy) {
          copy.style.opacity = String(Math.max(0, 1 - p * 1.6));
          copy.style.transform = `translateY(${-p * 70}px)`;
          copy.style.pointerEvents = p > 0.35 ? 'none' : '';
        }
        if (y > vh * 1.05) { if (!video.paused) video.pause(); }
        else if (video.paused && !document.hidden) tryPlay();
      });
    };
    const onVis = () => {
      if (document.hidden) video.pause();
      else if (window.scrollY <= window.innerHeight * 1.05) tryPlay();
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVis);
    return () => {
      video.removeEventListener('canplay', markReady);
      video.removeEventListener('playing', markReady);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return (
    <div className="hv" aria-label={label}>
      <div className="hv-media" ref={wrapRef}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="hv-poster" src="/film/poster.jpg" alt="" fetchPriority="high" />
        <video
          ref={videoRef}
          className={`hv-video${ready ? ' ready' : ''}`}
          src="/film/hero.mp4"
          poster="/film/poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onCanPlay={() => setReady(true)}
        />
      </div>
      <div className="hv-scrim" aria-hidden="true" />
      <div className="hv-grain" aria-hidden="true" />
    </div>
  );
}
