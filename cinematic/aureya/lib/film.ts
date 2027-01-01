// Shared mutable film state: GSAP ScrollTrigger writes `target`,
// the WebGL rig damps `current` toward it every frame (reverse scroll = reverse film).
export const film = { target: 0, current: 0, ready: false };

// Drag-to-rotate: pointer handlers write, the ring rig reads + damps.
export const drag = { rotY: 0, rotX: 0, targetY: 0, targetX: 0, active: false };

// Live gemstone switching: UI writes target colour, shader/material lerps to it.
export type GemKey = "diamond" | "emerald" | "ruby" | "sapphire";
export const GEMS: Record<GemKey, { label: string; color: string; emissive: string; carat: string; note: string }> = {
  diamond: { label: "Diamond", color: "#dbeafe", emissive: "#7ea6dd", carat: "2.40 ct", note: "Brilliant cut · D colour · VS1 (demo)" },
  emerald: { label: "Emerald", color: "#047857", emissive: "#064e3b", carat: "2.10 ct", note: "Step cut · vivid green (demo)" },
  ruby: { label: "Ruby", color: "#8f0f27", emissive: "#5f0a1a", carat: "1.95 ct", note: "Oval cut · pigeon-blood red (demo)" },
  sapphire: { label: "Sapphire", color: "#1d4ed8", emissive: "#172554", carat: "2.25 ct", note: "Cushion cut · royal blue (demo)" },
};
export const gemState: { key: GemKey } = { key: "diamond" };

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

export const inr = (n: number) => "₹" + n.toLocaleString("en-IN");
