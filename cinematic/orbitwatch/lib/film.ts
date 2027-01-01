// Shared mutable film state: GSAP writes progress, the Earth frame sequence reads it every frame.
export const film = { progress: 0, textureReady: false, firstFrame: false, framesLoaded: 0 };

const POINTS: Array<[number, number, number]> = [
  // progress, year, debris count (demo figures, labelled on screen)
  [0.0, 1957, 1],
  [0.16, 1970, 12480],
  [0.34, 1990, 184300],
  [0.52, 2009, 1240000],
  [0.7, 2025, 14820000],
  [0.9, 2049, 123001210],
  [1.0, 2049, 123001210],
];

export function filmAt(p: number): { year: number; count: number } {
  const c = Math.min(1, Math.max(0, p));
  for (let i = 0; i < POINTS.length - 1; i++) {
    const [p0, y0, n0] = POINTS[i];
    const [p1, y1, n1] = POINTS[i + 1];
    if (c <= p1 || i === POINTS.length - 2) {
      const t = p1 === p0 ? 1 : (c - p0) / (p1 - p0);
      const year = Math.round(y0 + (y1 - y0) * t);
      const count = Math.round(Math.exp(Math.log(n0) + (Math.log(n1) - Math.log(n0)) * t));
      return { year, count: c >= 0.9 ? 123001210 : Math.max(1, count) };
    }
  }
  return { year: 2049, count: 123001210 };
}

export function formatCount(n: number): string {
  const s = String(Math.min(999999999, Math.max(0, n))).padStart(9, "0");
  return `${s.slice(0, 3)}.${s.slice(3, 6)}.${s.slice(6)}`;
}
