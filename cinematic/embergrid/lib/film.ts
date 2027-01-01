// Scroll lock helper (drawer / modal). The hero film itself is a plain
// full-screen <video> now — no frame-sequence state lives here anymore.
export function lockScroll(lock: boolean) {
  if (typeof document === "undefined") return;
  document.documentElement.style.overflow = lock ? "hidden" : "";
  document.body.style.overflow = lock ? "hidden" : "";
}
