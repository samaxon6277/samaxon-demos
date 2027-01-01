// Shared mutable film state: GSAP writes progress, the WebGL scene reads it every frame.
export const film = {
  progress: 0,
  firstFrame: false,
  dragX: 0,      // accumulated globe drag rotation (radians)
  dragVel: 0,    // inertia
  dragging: false,
};
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
export const ease = (t: number) => t * t * (3 - 2 * t);
