// Shared mutable film state: GSAP ScrollTrigger writes `target`,
// the image-sequence canvas damps toward it every frame.
export const film = { target: 0, current: 0, ready: false };

type LenisLike = { stop: () => void; start: () => void };
export function lockScroll(lock: boolean) {
  if (typeof window === "undefined") return;
  const lenis = (window as unknown as { __lenis?: LenisLike }).__lenis;
  if (lock) {
    lenis?.stop();
    document.body.style.overflow = "hidden";
  } else {
    lenis?.start();
    document.body.style.overflow = "";
  }
}
