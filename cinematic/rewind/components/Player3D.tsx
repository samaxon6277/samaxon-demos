"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { RoundedBox, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import { useMemo, useRef, useState, useEffect } from "react";

export type PlayerState = { rotate: number; tilt: number; explode: number; playing: boolean; shell: string; cassette: string; drag: number };

/* Drag physics, shared between the pointer handlers and the render loop.
   offsetY/offsetX = angle actually shown; targetY/targetX = where the
   pointer has dragged to; velY/velX = release velocity (rad/s) that
   carries the model on with inertia and then settles softly. */
type Phys = {
  offsetY: number; targetY: number; offsetX: number; targetX: number;
  velY: number; velX: number; dragging: boolean; resetting: boolean; grab: number;
};
const newPhys = (): Phys => ({ offsetY: 0, targetY: 0, offsetX: 0, targetX: 0, velY: 0, velX: 0, dragging: false, resetting: false, grab: 0 });
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/* Soft limit for vertical tilt: free up to ±0.55 rad, then rubber-bands
   instead of stopping with a hard jerk. */
const softTilt = (raw: number) => {
  const a = Math.abs(raw);
  return a <= 0.55 ? raw : Math.sign(raw) * (0.55 + 0.16 * Math.tanh((a - 0.55) / 0.16));
};

function labelTexture() {
  const c = document.createElement("canvas"); c.width = 1024; c.height = 560;
  const x = c.getContext("2d")!;
  x.fillStyle = "#fff3dc"; x.fillRect(0, 0, 1024, 560);
  x.fillStyle = "#ff5a00"; x.fillRect(0, 0, 1024, 92); x.fillRect(0, 478, 1024, 82);
  x.fillStyle = "#101410"; x.font = "900 74px Arial"; x.fillText("REWIND", 52, 178);
  x.font = "700 42px Arial"; x.fillStyle = "#ff5a00"; x.fillText("CHROME 90  •  SIDE A", 560, 172);
  x.fillStyle = "#101410"; x.font = "600 34px Arial";
  x.fillText("01  Unleash The Beat", 56, 448); x.fillText("02  Sage Green Summer", 540, 448);
  x.fillStyle = "#fff"; x.font = "900 40px Arial"; x.fillText("DOLBY NR  •  TYPE II", 52, 64);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return t;
}

function Reel({ pos, speed, playing, phys }: { pos: [number, number, number]; speed: number; playing: boolean; phys: React.MutableRefObject<Phys> }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, rawD) => {
    if (!ref.current) return;
    const d = Math.min(rawD, 0.05); /* No reel jump when returning to the tab. */
    /* Reels spin up a little with the drag/fling speed, then settle back. */
    const boost = Math.min(Math.abs(phys.current.velY), 6) * 0.5 + phys.current.grab * 0.6;
    ref.current.rotation.z -= d * ((playing ? speed : speed * 0.12) + boost);
  });
  return (
    <group position={pos} ref={ref}>
      <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.27, 0.27, 0.09, 48]} /><meshStandardMaterial color="#171a17" roughness={0.45} /></mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.055]}><torusGeometry args={[0.27, 0.024, 12, 48]} /><meshStandardMaterial color="#f4ead2" roughness={0.35} /></mesh>
      {[0, 60, 120, 180, 240, 300].map(a => (
        <mesh key={a} position={[Math.cos(a * Math.PI / 180) * 0.15, Math.sin(a * Math.PI / 180) * 0.15, 0.07]} rotation={[0, 0, a * Math.PI / 180]}>
          <boxGeometry args={[0.24, 0.07, 0.05]} /><meshStandardMaterial color="#fff8ec" roughness={0.3} />
        </mesh>
      ))}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.08]}><cylinderGeometry args={[0.09, 0.09, 0.08, 24]} /><meshStandardMaterial color="#ff5a00" roughness={0.3} /></mesh>
    </group>
  );
}

function Screw({ pos }: { pos: [number, number, number] }) {
  return <group position={pos}>
    <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.055, 0.055, 0.04, 24]} /><meshStandardMaterial color="#c9ced2" metalness={0.95} roughness={0.18} /></mesh>
    <mesh position={[0, 0, 0.025]}><boxGeometry args={[0.075, 0.014, 0.012]} /><meshStandardMaterial color="#333" /></mesh>
  </group>;
}

function Model({ s, phys, boxRef }: { s: React.MutableRefObject<PlayerState>; phys: React.MutableRefObject<Phys>; boxRef: React.RefObject<HTMLDivElement | null> }) {
  const root = useRef<THREE.Group>(null);
  const lid = useRef<THREE.Group>(null); const cass = useRef<THREE.Group>(null);
  const pcb = useRef<THREE.Group>(null); const back = useRef<THREE.Group>(null); const top = useRef<THREE.Group>(null);
  const [tex, setTex] = useState<THREE.Texture | null>(null);
  const [shell, setShell] = useState("#cfe0c4"); const [cassette, setCassette] = useState("#4d7c4f");
  const time = useRef(0);
  useEffect(() => { setTex(labelTexture()); }, []);
  useFrame((state, rawD) => {
    const v = s.current;
    const d = Math.min(rawD, 0.05); /* A tab switch or hiccup must never cause a jump. */
    time.current += d; const t = time.current;
    const p = phys.current;
    if (p.dragging) {
      /* Tight tracking with the pointer: only one frame of micro-smoothing,
         so the angle stays exactly where the finger or cursor turned it. */
      p.offsetY = THREE.MathUtils.damp(p.offsetY, p.targetY, 72, d);
      p.offsetX = THREE.MathUtils.damp(p.offsetX, p.targetX, 56, d);
    } else if (p.resetting) {
      p.offsetY = THREE.MathUtils.damp(p.offsetY, p.targetY, 4.2, d);
      p.offsetX = THREE.MathUtils.damp(p.offsetX, 0, 4.2, d);
      p.targetX = p.offsetX;
      if (Math.abs(p.targetY - p.offsetY) < 0.001 && Math.abs(p.offsetX) < 0.001) { p.offsetY = p.targetY; p.offsetX = 0; p.resetting = false; }
    } else {
      /* Inertia: after release it keeps turning with its velocity, then
         friction eases it to a stop — it never halts abruptly. */
      if (p.velY !== 0) {
        p.offsetY += p.velY * d;
        p.velY *= Math.exp(-2.05 * d);
        if (Math.abs(p.velY) < 0.03) p.velY = 0;
        p.targetY = p.offsetY;
      }
      /* A spring returns the tilt to its designed angle (critically damped). */
      if (p.offsetX !== 0 || p.velX !== 0) {
        p.velX += (-16 * p.offsetX - 7.6 * p.velX) * d;
        p.offsetX += p.velX * d;
        if (Math.abs(p.offsetX) < 0.0008 && Math.abs(p.velX) < 0.008) { p.offsetX = 0; p.velX = 0; }
        p.targetX = p.offsetX;
      }
    }
    p.grab = THREE.MathUtils.damp(p.grab, p.dragging ? 1 : 0, 9, d);
    v.drag = p.offsetY;
    if (boxRef.current) {
      boxRef.current.dataset.angle = p.offsetY.toFixed(4);
      boxRef.current.dataset.vel = p.velY.toFixed(3);
    }
    if (root.current) {
      /* Scroll rotation (already smooth from the GSAP scrub) plus the drag
         angle, added directly — the old damp-lag rubbery feeling is gone. */
      root.current.rotation.y = v.rotate + p.offsetY;
      root.current.rotation.x = v.tilt + p.offsetX + Math.sin(t * 0.7) * 0.025 * (1 - p.grab);
      root.current.position.y = Math.sin(t * 1.1) * 0.07 * (1 - p.grab * 0.55);
      root.current.rotation.z = Math.sin(t * 0.55) * 0.018 * (1 - p.grab);
      const sc = 1 + p.grab * 0.016;
      root.current.scale.set(sc, sc, sc);
    }
    const e = v.explode;
    if (lid.current) lid.current.position.z = e * 1.55;
    if (cass.current) cass.current.position.z = 0.18 + e * 0.72;
    if (pcb.current) pcb.current.position.z = -e * 0.72;
    if (back.current) back.current.position.z = -e * 1.5;
    if (top.current) top.current.position.y = e * 0.65;
    if (shell !== v.shell) setShell(v.shell);
    if (cassette !== v.cassette) setCassette(v.cassette);
  });
  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({ color: shell, transparent: true, opacity: 0.2, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, side: THREE.DoubleSide }), [shell]);
  const playing = s.current.playing;
  return (
    <group ref={root} rotation={[0.08, -0.35, 0]}>
        {/* back shell */}
        <group ref={back}>
          <RoundedBox args={[3.55, 2.35, 0.16]} radius={0.16} position={[0, 0, -0.34]} material={glass} />
          <RoundedBox args={[3.3, 2.1, 0.06]} radius={0.12} position={[0, 0, -0.25]}><meshStandardMaterial color="#2e3b2c" roughness={0.5} /></RoundedBox>
          {tex && <mesh position={[0, 0.35, -0.29]} rotation={[0, Math.PI, 0]}><planeGeometry args={[2.5, 1.35]} /><meshStandardMaterial map={tex} roughness={0.55} /></mesh>}
          {/* battery */}
          <RoundedBox args={[1.15, 0.52, 0.18]} radius={0.07} position={[-0.95, -0.72, -0.12]}><meshStandardMaterial color="#ff5a00" roughness={0.35} /></RoundedBox>
          <mesh position={[-0.95, -0.72, -0.015]}><planeGeometry args={[0.9, 0.3]} /><meshStandardMaterial color="#fff3dc" /></mesh>
        </group>
        {/* PCB + motor + belt */}
        <group ref={pcb}>
          <RoundedBox args={[3.25, 2.05, 0.07]} radius={0.08} position={[0, 0, -0.08]}><meshStandardMaterial color="#14532d" roughness={0.5} /></RoundedBox>
          {[-1.15, -0.35, 0.5, 1.15].map((x, i) => (
            <mesh key={x} position={[x, i % 2 ? 0.62 : -0.68, 0.0]}><boxGeometry args={[0.52, 0.3, 0.12]} /><meshStandardMaterial color="#111" roughness={0.35} /></mesh>
          ))}
          {[-1.35, -0.8, 0.85, 1.35].map(x => (
            <mesh key={x} position={[x, 0.82, 0.02]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.09, 0.09, 0.2, 20]} /><meshStandardMaterial color="#2456a6" metalness={0.4} roughness={0.3} /></mesh>
          ))}
          <mesh position={[1.18, -0.55, 0.08]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.34, 0.34, 0.3, 36]} /><meshStandardMaterial color="#b9c0c6" metalness={0.95} roughness={0.2} /></mesh>
          <mesh position={[0.72, -0.48, 0.06]} rotation={[0, 0, 0.06]}><torusGeometry args={[0.52, 0.03, 10, 64]} /><meshStandardMaterial color="#0a0a0a" roughness={0.7} /></mesh>
          {/* copper traces */}
          {[-0.7, -0.35, 0, 0.35, 0.7].map(y => <mesh key={y} position={[0, y, -0.035]}><boxGeometry args={[3.0, 0.018, 0.01]} /><meshStandardMaterial color="#d8a94e" metalness={0.9} roughness={0.25} /></mesh>)}
        </group>
        {/* cassette */}
        <group ref={cass} position={[0, 0.08, 0.18]}>
          <RoundedBox args={[3.05, 1.95, 0.24]} radius={0.13}><meshPhysicalMaterial color={cassette} roughness={0.32} clearcoat={0.6} /></RoundedBox>
          {tex && <mesh position={[0, 0.12, 0.13]}><planeGeometry args={[2.78, 1.52]} /><meshStandardMaterial map={tex} roughness={0.55} /></mesh>}
          <RoundedBox args={[2.0, 0.6, 0.05]} radius={0.18} position={[0, 0.18, 0.16]}><meshPhysicalMaterial color="#101410" transparent opacity={0.88} roughness={0.12} clearcoat={1} /></RoundedBox>
          <Reel pos={[-0.62, 0.18, 0.2]} speed={2.4} playing={playing} phys={phys} />
          <Reel pos={[0.62, 0.18, 0.2]} speed={1.55} playing={playing} phys={phys} />
          <mesh position={[0, 0.18, 0.19]}><boxGeometry args={[0.62, 0.045, 0.02]} /><meshStandardMaterial color="#3a2417" /></mesh>
          {[-1.32, 1.32].map(x => [-0.8, 0.8].map(y => <Screw key={`${x}${y}`} pos={[x, y, 0.14]} />))}
          <RoundedBox args={[1.7, 0.34, 0.06]} radius={0.05} position={[0, -0.72, 0.14]}><meshStandardMaterial color="#101410" roughness={0.4} /></RoundedBox>
        </group>
        {/* top controls */}
        <group ref={top}>
          {[[-1.15, "#101410"], [-0.55, "#101410"], [0.05, "#ff5a00"], [0.65, "#101410"], [1.2, "#101410"]].map(([x, c], i) => (
            <RoundedBox key={i} args={[0.42, 0.2, 0.42]} radius={0.06} position={[x as number, 1.24, 0]}><meshStandardMaterial color={c as string} roughness={0.3} /></RoundedBox>
          ))}
          <mesh position={[1.62, 0.55, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.3, 0.3, 0.16, 36]} /><meshStandardMaterial color="#101410" roughness={0.35} /></mesh>
          <mesh position={[1.72, 0.55, 0]} rotation={[0, 0, Math.PI / 2]}><torusGeometry args={[0.3, 0.035, 10, 36]} /><meshStandardMaterial color="#ff5a00" /></mesh>
        </group>
        {/* transparent lid */}
        <group ref={lid}>
          <RoundedBox args={[3.55, 2.35, 0.14]} radius={0.16} position={[0, 0, 0.48]} material={glass} />
          <RoundedBox args={[2.5, 1.05, 0.05]} radius={0.2} position={[0, 0.26, 0.56]}><meshPhysicalMaterial color="#ffffff" transparent opacity={0.14} roughness={0.03} clearcoat={1} /></RoundedBox>
          {[-1.58, 1.58].map(x => [-0.98, 0.98].map(y => <Screw key={`${x}${y}`} pos={[x, y, 0.57]} />))}
          <mesh position={[1.38, -0.82, 0.58]}><sphereGeometry args={[0.055, 20, 20]} /><meshStandardMaterial color="#ff5a00" emissive="#ff5a00" emissiveIntensity={playing ? 3 : 0.7} /></mesh>
          
        </group>
    </group>
  );
}

export default function Player3D({ state, height = "100%" }: { state: React.MutableRefObject<PlayerState>; height?: string }) {
  const phys = useRef<Phys>(newPhys());
  const boxRef = useRef<HTMLDivElement>(null);
  /* Tab hidden or canvas off screen: rendering stops, so two 3D scenes
     never consume the GPU at the same time. */
  const [live, setLive] = useState(true);
  const [mobile] = useState(() => typeof window !== "undefined" && matchMedia("(max-width:760px)").matches);
  useEffect(() => {
    let vis = !document.hidden, near = true;
    const apply = () => setLive(vis && near);
    const onVis = () => { vis = !document.hidden; apply(); };
    document.addEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver(es => { near = es[0].isIntersecting; apply(); }, { rootMargin: "160px" });
    if (boxRef.current) io.observe(boxRef.current);
    return () => { document.removeEventListener("visibilitychange", onVis); io.disconnect(); };
  }, []);
  /* Only one active pointer; a second finger cannot spoil the drag. */
  const ptr = useRef<{
    id: number; x: number; y: number; startX: number; startY: number;
    intent: "pending" | "drag" | "scroll"; radPerPx: number; rawTilt: number;
    samples: { t: number; y: number; x: number }[];
  } | null>(null);

  const applyDelta = (dx: number, dy: number, t: number) => {
    const p = phys.current; const a = ptr.current; if (!a) return;
    p.targetY += dx * a.radPerPx;
    a.rawTilt += dy * a.radPerPx * 0.55;
    p.targetX = softTilt(a.rawTilt);
    a.samples.push({ t, y: p.targetY, x: p.targetX });
    while (a.samples.length > 2 && t - a.samples[0].t > 120) a.samples.shift();
  };

  const endDrag = (fling: boolean, releaseT = performance.now()) => {
    const p = phys.current; const a = ptr.current;
    p.dragging = false;
    if (fling && a && a.intent === "drag") {
      /* Only the speed of the last ~110ms counts — earlier fast movement has
         no effect, and holding it still means no fling on release. */
      const s = a.samples;
      const last = s[s.length - 1];
      const first = s.find(q => last.t - q.t <= 120) || last;
      const dt = (last.t - first.t) / 1000;
      const gap = releaseT - last.t;
      if (dt > 0.02 && gap < 260) {
        /* While held still, the speed eases down gradually — no sudden
           cutoff and no fling from earlier movement. */
        const decay = Math.exp(-Math.max(0, gap - 40) / 90);
        p.velY = clamp((last.y - first.y) / dt, -8, 8) * decay;
        p.velX = clamp((last.x - first.x) / dt, -3, 3) * decay;
      } else { p.velY = 0; p.velX = 0; }
      /* The remaining micro-smoothing gap melts into the inertia too — no jump. */
      p.velY = clamp(p.velY + (p.targetY - p.offsetY) * 14, -8.5, 8.5);
    } else { p.velY = 0; p.velX = 0; p.targetY = p.offsetY; p.targetX = p.offsetX; }
    ptr.current = null;
  };

  return (
    <div className="canvasBox" style={{ height }} ref={boxRef} data-testid="player3d"
      tabIndex={0} role="application"
      aria-label="Rewind cassette player 3D model. Drag to rotate, double-click to reset, or use arrow keys."
      title="Drag to rotate · Double-click to reset"
      onDragStart={e => e.preventDefault()}
      onPointerDown={e => {
        if (ptr.current) return;
        if (e.pointerType === "mouse" && e.button !== 0) return;
        const p = phys.current;
        /* Catching moving inertia: the velocity stops right there, the angle does not jump. */
        p.velY = 0; p.velX = 0; p.resetting = false; p.dragging = true;
        p.targetY = p.offsetY; p.targetX = p.offsetX;
        const w = boxRef.current?.clientWidth || window.innerWidth;
        /* Angle mapping scaled to screen size: a full turn takes ~520px of
           drag on a phone and ~900px on a large screen — the same feel everywhere. */
        const radPerPx = (Math.PI * 2) / clamp(w * 0.85, 520, 900);
        ptr.current = {
          id: e.pointerId, x: e.clientX, y: e.clientY, startX: e.clientX, startY: e.clientY,
          intent: e.pointerType === "touch" ? "pending" : "drag",
          radPerPx, rawTilt: p.offsetX,
          samples: [{ t: performance.now(), y: p.targetY, x: p.targetX }],
        };
        try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* The drag still works even without pointer capture. */ }
      }}
      onPointerMove={e => {
        const a = ptr.current;
        if (!a || e.pointerId !== a.id || a.intent === "scroll") return;
        /* Take the intermediate points from a high-refresh mouse too — no movement is missed. */
        const coalesced = e.nativeEvent.getCoalescedEvents?.();
        const events = coalesced && coalesced.length ? coalesced : [e.nativeEvent];
        for (const ev of events) {
          const dx = ev.clientX - a.x; const dy = ev.clientY - a.y;
          a.x = ev.clientX; a.y = ev.clientY;
          if (a.intent === "pending") {
            const tx = ev.clientX - a.startX; const ty = ev.clientY - a.startY;
            if (Math.hypot(tx, ty) < 4) continue;
            /* A finger moving mostly up and down means page scrolling, not
               rotation. The browser takes the scroll; we stay out of the way. */
            if (Math.abs(ty) > Math.abs(tx) * 1.35) { a.intent = "scroll"; phys.current.dragging = false; return; }
            a.intent = "drag";
            applyDelta(tx, ty, ev.timeStamp); /* The opening pixels count too, so the angle stays exact. */
          } else {
            applyDelta(dx, dy, ev.timeStamp);
          }
        }
      }}
      onPointerUp={e => { if (ptr.current && e.pointerId === ptr.current.id) endDrag(true, e.timeStamp); }}
      onPointerCancel={e => { if (ptr.current && e.pointerId === ptr.current.id) endDrag(false); }}
      onLostPointerCapture={e => { if (ptr.current && e.pointerId === ptr.current.id) endDrag(false); }}
      onDoubleClick={() => {
        const p = phys.current;
        if (p.dragging) return;
        p.velY = 0; p.velX = 0; p.resetting = true;
        p.targetY = Math.round(p.offsetY / (Math.PI * 2)) * Math.PI * 2;
      }}
      onKeyDown={e => {
        const p = phys.current;
        if (p.dragging) return;
        if (e.key === "ArrowRight") { p.velY = clamp(p.velY + 2.4, -8, 8); e.preventDefault(); }
        else if (e.key === "ArrowLeft") { p.velY = clamp(p.velY - 2.4, -8, 8); e.preventDefault(); }
        else if (e.key === "ArrowDown") { p.velX = clamp(p.velX + 1.6, -3, 3); e.preventDefault(); }
        else if (e.key === "ArrowUp") { p.velX = clamp(p.velX - 1.6, -3, 3); e.preventDefault(); }
      }}>
      <Canvas frameloop={live ? "always" : "never"} dpr={mobile ? [1, 1.5] : [1, 2]} camera={{ position: [0, 0.4, 8.4], fov: 38 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance", stencil: false }}>
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 6, 6]} intensity={2.4} />
        <directionalLight position={[-6, 2, -3]} intensity={1.1} color="#ffb37a" />
        <pointLight position={[0, -3, 4]} intensity={12} color="#ff5a00" />
        <Model s={state} phys={phys} boxRef={boxRef} />
        <ContactShadows position={[0, -1.75, 0]} opacity={0.42} scale={9} blur={2.6} far={3} resolution={512} />
      </Canvas>
    </div>
  );
}
