"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type FilmState = { p: number; dragX: number; dragY: number };

const GOLD = "#c9a24b", GOLD2 = "#e8c877", MAROON = "#6e1423", BLUSH = "#e8a7b0", IVORY = "#fff6e8", ROSE = "#b83a52";

function garlandPoints(a: THREE.Vector3, b: THREE.Vector3, sag: number, n: number) {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = a.clone().lerp(b, t);
    p.y -= Math.sin(t * Math.PI) * sag;
    pts.push(p);
  }
  return pts;
}

function Flowers() {
  const ref = useRef<THREE.InstancedMesh>(null!);
  const { positions, colors } = useMemo(() => {
    const pos: THREE.Vector3[] = [], col: THREE.Color[] = [];
    const palette = [MAROON, ROSE, BLUSH, "#f2c14e", IVORY, "#e07a2f"].map(c => new THREE.Color(c));
    let k = 0;
    const add = (pts: THREE.Vector3[]) => pts.forEach(p => { pos.push(p); col.push(palette[k++ % palette.length]); });
    // swags across arch top
    for (let s = 0; s < 3; s++) {
      const y = 5.15 - s * 0.42;
      add(garlandPoints(new THREE.Vector3(-3.4, y, 0.15 + s * 0.12), new THREE.Vector3(0, y + 0.55, 0.15 + s * 0.12), 0.85, 26));
      add(garlandPoints(new THREE.Vector3(0, y + 0.55, 0.15 + s * 0.12), new THREE.Vector3(3.4, y, 0.15 + s * 0.12), 0.85, 26));
    }
    // hanging strings from arch curve
    for (let i = 0; i < 17; i++) {
      const a = (i / 16) * Math.PI;
      const x = Math.cos(a) * 3.45, y = 2.6 + Math.sin(a) * 3.0;
      const len = 6 + Math.round(Math.sin(a) * 7);
      for (let j = 0; j < len; j++) { pos.push(new THREE.Vector3(x, y - j * 0.19, 0.32)); col.push(palette[k++ % palette.length]); }
    }
    // pillar wraps
    [-3.55, 3.55].forEach(x => {
      for (let j = 0; j < 44; j++) {
        const t = j / 44, ang = t * Math.PI * 7;
        pos.push(new THREE.Vector3(x + Math.cos(ang) * 0.34, 0.5 + t * 4.6, Math.sin(ang) * 0.34));
        col.push(palette[k++ % palette.length]);
      }
    });
    // floor petals ring
    for (let j = 0; j < 130; j++) {
      const ang = (j / 130) * Math.PI * 2, r = 2.2 + ((j * 37) % 20) / 9;
      pos.push(new THREE.Vector3(Math.cos(ang) * r, 0.06, Math.sin(ang) * r * 0.72 + 0.6));
      col.push(palette[k++ % palette.length]);
    }
    return { positions: pos, colors: col };
  }, []);
  useLayoutEffect(() => {
    const dummy = new THREE.Object3D();
    positions.forEach((p, i) => {
      dummy.position.copy(p);
      const s = p.y < 0.2 ? 0.075 : 0.105 + ((i * 13) % 5) * 0.012;
      dummy.scale.set(s, s * (p.y < 0.2 ? 0.35 : 0.9), s);
      dummy.rotation.set(i, i * 1.7, 0);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
      ref.current.setColorAt(i, colors[i]);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true;
  }, [positions, colors]);
  useFrame(({ clock }) => {
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.55) * 0.004;
    ref.current.position.y = Math.sin(clock.elapsedTime * 0.8) * 0.02;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, positions.length]} frustumCulled={false}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial roughness={0.65} metalness={0.05} />
    </instancedMesh>
  );
}

function Arch() {
  return (
    <group>
      {/* main arch */}
      <mesh position={[0, 2.6, 0]}>
        <torusGeometry args={[3.45, 0.17, 20, 90, Math.PI]} />
        <meshStandardMaterial color={GOLD} metalness={0.92} roughness={0.24} />
      </mesh>
      <mesh position={[0, 2.6, -0.55]}>
        <torusGeometry args={[3.05, 0.09, 16, 80, Math.PI]} />
        <meshStandardMaterial color={MAROON} metalness={0.35} roughness={0.4} />
      </mesh>
      <mesh position={[0, 2.6, 0.42]}>
        <torusGeometry args={[3.8, 0.055, 12, 90, Math.PI]} />
        <meshStandardMaterial color={GOLD2} metalness={0.95} roughness={0.16} emissive="#7a5510" emissiveIntensity={0.35} />
      </mesh>
      {/* pillars */}
      {[-3.55, 3.55].map(x => (
        <group key={x} position={[x, 0, 0]}>
          <mesh position={[0, 2.6, 0]}><cylinderGeometry args={[0.24, 0.3, 5.2, 24]} /><meshStandardMaterial color="#f3e2c2" metalness={0.55} roughness={0.32} /></mesh>
          <mesh position={[0, 5.28, 0]}><cylinderGeometry args={[0.44, 0.3, 0.24, 24]} /><meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.25} /></mesh>
          <mesh position={[0, 0.22, 0]}><cylinderGeometry args={[0.52, 0.62, 0.44, 24]} /><meshStandardMaterial color={MAROON} metalness={0.3} roughness={0.45} /></mesh>
          {[1.2, 2.6, 4.0].map(y => (
            <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.29, 0.045, 12, 32]} /><meshStandardMaterial color={GOLD} metalness={0.92} roughness={0.2} />
            </mesh>
          ))}
          {/* drape */}
          <mesh position={[x > 0 ? 0.55 : -0.55, 3.1, -0.35]} rotation={[0, 0, x > 0 ? -0.16 : 0.16]}>
            <coneGeometry args={[0.62, 4.4, 24, 1, true]} />
            <meshStandardMaterial color={BLUSH} transparent opacity={0.5} side={THREE.DoubleSide} roughness={0.9} />
          </mesh>
        </group>
      ))}
      {/* steps + platform */}
      <mesh position={[0, 0.09, 0.4]} receiveShadow><boxGeometry args={[8.6, 0.18, 3.6]} /><meshStandardMaterial color="#f7e8cf" roughness={0.55} metalness={0.12} /></mesh>
      <mesh position={[0, 0.26, 0.1]}><boxGeometry args={[7.4, 0.18, 2.7]} /><meshStandardMaterial color="#efd9b8" roughness={0.5} metalness={0.15} /></mesh>
      <mesh position={[0, 0.37, 0.1]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[2.5, 48]} /><meshStandardMaterial color={MAROON} roughness={0.85} /></mesh>
      <mesh position={[0, 0.385, 0.1]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[2.28, 2.44, 48]} /><meshStandardMaterial color={GOLD2} metalness={0.85} roughness={0.3} /></mesh>
      {/* diyas */}
      {[-2.9, -1.9, 1.9, 2.9].map((x, i) => (
        <group key={x} position={[x, 0.42, 1.55]}>
          <mesh><cylinderGeometry args={[0.17, 0.09, 0.12, 20]} /><meshStandardMaterial color="#8a4b1d" roughness={0.7} /></mesh>
          <mesh position={[0, 0.17, 0]}><sphereGeometry args={[0.055, 12, 12]} /><meshStandardMaterial color="#ffca6a" emissive="#ff9d2e" emissiveIntensity={3.2} /></mesh>
          {i % 2 === 0 && <pointLight position={[0, 0.35, 0.2]} intensity={2.6} distance={3.6} color="#ffb35c" />}
        </group>
      ))}
      {/* backdrop glow disc - sunset */}
      <mesh position={[0, 3.1, -4.6]}>
        <circleGeometry args={[3.1, 48]} />
        <meshBasicMaterial color="#f6c177" transparent opacity={0.55} />
      </mesh>
      <mesh position={[0, 3.1, -4.7]}>
        <circleGeometry args={[4.4, 48]} />
        <meshBasicMaterial color="#f3a9a0" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function Rings({ state }: { state: React.MutableRefObject<FilmState> }) {
  const g = useRef<THREE.Group>(null!);
  const r1 = useRef<THREE.Group>(null!), r2 = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, p = state.current.p;
    const orbit = THREE.MathUtils.smoothstep(p, 0.45, 0.95);
    g.current.position.y = 2.55 + Math.sin(t * 0.9) * 0.09 + orbit * 0.25;
    g.current.rotation.y = Math.sin(t * 0.35) * 0.22 + orbit * Math.PI * 1.15;
    r1.current.rotation.set(Math.sin(t * 0.7) * 0.18, t * 0.45, 0.28);
    r2.current.rotation.set(Math.cos(t * 0.6) * 0.18, -t * 0.38, -0.28);
    const s = 1 + orbit * 0.22;
    g.current.scale.setScalar(s);
  });
  const ring = (diamond: boolean) => (
    <>
      <mesh castShadow>
        <torusGeometry args={[0.62, 0.085, 24, 72]} />
        <meshStandardMaterial color="#e6bd5e" metalness={1} roughness={0.14} emissive="#6b4a08" emissiveIntensity={0.28} />
      </mesh>
      <mesh>
        <torusGeometry args={[0.62, 0.032, 16, 72]} />
        <meshStandardMaterial color="#fff0c0" metalness={1} roughness={0.08} />
      </mesh>
      {diamond && (
        <group position={[0, 0.72, 0]}>
          <mesh><octahedronGeometry args={[0.21, 0]} /><meshStandardMaterial color="#ffffff" metalness={0.1} roughness={0.02} emissive="#cfe6ff" emissiveIntensity={1.5} flatShading /></mesh>
          <mesh position={[0, -0.14, 0]}><cylinderGeometry args={[0.05, 0.09, 0.16, 6]} /><meshStandardMaterial color={GOLD} metalness={1} roughness={0.18} /></mesh>
          <pointLight intensity={5} distance={4} color="#ffe9b0" />
        </group>
      )}
    </>
  );
  return (
    <group ref={g} position={[0, 2.55, 0.25]}>
      <group ref={r1} position={[-0.42, 0.08, 0]}>{ring(true)}</group>
      <group ref={r2} position={[0.44, -0.1, 0.12]}>{ring(false)}</group>
    </group>
  );
}

function Dust({ mobile }: { mobile: boolean }) {
  const ref = useRef<THREE.Points>(null!);
  const n = mobile ? 420 : 1100;
  const { pos, seed } = useMemo(() => {
    const pos = new Float32Array(n * 3), seed = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      pos[i * 3] = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 13;
      pos[i * 3 + 1] = Math.abs((Math.sin(i * 78.233) * 12543.2) % 1) * 7;
      pos[i * 3 + 2] = ((Math.sin(i * 3.7) * 9876.5) % 1) * 7;
      seed[i] = i * 0.37;
    }
    return { pos, seed };
  }, [n]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < n; i++) {
      arr[i * 3 + 1] += Math.sin(t * 0.6 + seed[i]) * 0.0016 + 0.0012;
      if (arr[i * 3 + 1] > 7.4) arr[i * 3 + 1] = 0.15;
      arr[i * 3] += Math.cos(t * 0.4 + seed[i]) * 0.0014;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#f4cf7d" size={mobile ? 0.045 : 0.035} transparent opacity={0.85} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

function makeArtTexture(hue: number, label: string) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 640;
  const x = c.getContext("2d")!;
  const g = x.createLinearGradient(0, 0, 0, 640);
  g.addColorStop(0, `hsl(${hue} 72% 82%)`); g.addColorStop(0.55, `hsl(${hue + 18} 68% 62%)`); g.addColorStop(1, `hsl(${hue - 12} 62% 34%)`);
  x.fillStyle = g; x.fillRect(0, 0, 512, 640);
  x.fillStyle = "rgba(255,240,200,.92)"; x.beginPath(); x.arc(256, 235, 92, 0, Math.PI * 2); x.fill();
  x.strokeStyle = "rgba(110,20,35,.9)"; x.lineWidth = 17;
  x.beginPath(); x.arc(256, 400, 168, Math.PI, 0); x.stroke();
  x.beginPath(); x.moveTo(88, 400); x.lineTo(88, 590); x.moveTo(424, 400); x.lineTo(424, 590); x.stroke();
  x.strokeStyle = "#e8c877"; x.lineWidth = 9;
  x.beginPath(); x.arc(226, 470, 48, 0, Math.PI * 2); x.stroke();
  x.beginPath(); x.arc(292, 470, 48, 0, Math.PI * 2); x.stroke();
  for (let i = 0; i < 46; i++) {
    x.fillStyle = ["#6e1423", "#e8a7b0", "#f2c14e", "#fff6e8"][i % 4];
    const a = (i / 45) * Math.PI;
    x.beginPath(); x.arc(256 + Math.cos(a) * 168, 400 - Math.sin(a) * 168, 11, 0, Math.PI * 2); x.fill();
  }
  x.fillStyle = "rgba(255,246,232,.95)"; x.font = "600 30px Georgia"; x.textAlign = "center"; x.fillText(label, 256, 92);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

function FloatingFrames({ state }: { state: React.MutableRefObject<FilmState> }) {
  const g = useRef<THREE.Group>(null!);
  const frames = useMemo(() => [
    { p: [-5.4, 3.5, -1.6], r: 0.5, hue: 18, label: "HALDI" },
    { p: [5.5, 3.9, -1.4], r: -0.5, hue: 340, label: "VOWS" },
    { p: [-4.9, 1.5, 1.2], r: 0.75, hue: 42, label: "RINGS" },
    { p: [5.0, 1.35, 1.4], r: -0.75, hue: 12, label: "RECEPTION" },
    { p: [-6.2, 4.9, -3.4], r: 0.35, hue: 355, label: "BARAAT" },
    { p: [6.3, 5.0, -3.2], r: -0.35, hue: 28, label: "VIDAAI" },
  ].map(f => ({ ...f, tex: typeof document !== "undefined" ? makeArtTexture(f.hue, f.label) : null })), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, p = state.current.p;
    const reveal = THREE.MathUtils.smoothstep(p, 0.62, 1);
    g.current.children.forEach((child, i) => {
      const f = frames[i];
      child.position.y = f.p[1] + Math.sin(t * 0.8 + i * 1.4) * 0.14;
      child.position.x = f.p[0] * (1.25 - reveal * 0.25) + state.current.dragX * (i % 2 ? -0.35 : 0.35);
      child.rotation.y = f.r + Math.sin(t * 0.45 + i) * 0.09 + state.current.dragX * 0.18;
      const s = 0.72 + reveal * 0.38;
      child.scale.setScalar(s);
    });
  });
  return (
    <group ref={g}>
      {frames.map((f, i) => (
        <group key={i} position={f.p as [number, number, number]} rotation={[0, f.r, 0]}>
          <mesh position={[0, 0, -0.045]}><boxGeometry args={[1.28, 1.6, 0.07]} /><meshStandardMaterial color={GOLD} metalness={0.9} roughness={0.28} /></mesh>
          <mesh>{f.tex && <meshBasicMaterial map={f.tex} />}<planeGeometry args={[1.14, 1.46]} /></mesh>
        </group>
      ))}
    </group>
  );
}

function CameraRig({ state }: { state: React.MutableRefObject<FilmState> }) {
  const { camera, size } = useThree();
  const cur = useRef(new THREE.Vector3(0, 2.6, 15));
  const look = useRef(new THREE.Vector3(0, 2.7, 0));
  useFrame((_, dt) => {
    const p = state.current.p;
    const mobile = size.width < 720;
    const zBase = mobile ? 18.5 : 14.5;
    // keyframed path: dolly-in -> through arch -> orbit pull-back
    let x = 0, y = 2.7, z = zBase, ly = 2.7;
    if (p < 0.38) { const t = p / 0.38; z = THREE.MathUtils.lerp(zBase, 8.2, t); y = THREE.MathUtils.lerp(2.9, 2.55, t); }
    else if (p < 0.68) { const t = (p - 0.38) / 0.3; z = THREE.MathUtils.lerp(8.2, 3.1, t); y = THREE.MathUtils.lerp(2.55, 2.65, t); x = Math.sin(t * Math.PI) * 0.55; ly = 2.6; }
    else { const t = (p - 0.68) / 0.32; const ang = t * Math.PI * 0.36; const r = THREE.MathUtils.lerp(3.4, mobile ? 13.5 : 10.2, Math.pow(t, 0.72)); z = Math.cos(ang) * r; x = Math.sin(ang) * r * 0.92; y = THREE.MathUtils.lerp(2.65, 3.7, t); ly = 2.75; }
    const target = new THREE.Vector3(x + state.current.dragX * 1.1, y + state.current.dragY * 0.55, z);
    const k = 1 - Math.pow(0.0018, Math.min(dt, 0.05));
    cur.current.lerp(target, k);
    look.current.lerp(new THREE.Vector3(state.current.dragX * 0.4, ly, 0.2), k);
    camera.position.copy(cur.current);
    camera.lookAt(look.current);
  });
  return null;
}

export default function Scene3D({ state, mobile }: { state: React.MutableRefObject<FilmState>; mobile: boolean }) {
  return (
    <Canvas
      dpr={mobile ? [1, 1.5] : [1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ fov: mobile ? 52 : 42, near: 0.1, far: 60, position: [0, 2.9, 15] }}
      style={{ width: "100%", height: "100%" }}
    >
      <fog attach="fog" args={["#f7ddc4", 13, 30]} />
      <ambientLight intensity={0.85} color="#ffe9cf" />
      <directionalLight position={[-6, 9, 7]} intensity={2.4} color="#ffd9a0" />
      <directionalLight position={[7, 5, -4]} intensity={1.1} color="#f0a6a0" />
      <pointLight position={[0, 3.4, 4.5]} intensity={14} distance={14} color="#ffcf87" />
      <Arch />
      <Flowers />
      <Rings state={state} />
      <FloatingFrames state={state} />
      <Dust mobile={mobile} />
      {/* ground */}
      <mesh position={[0, -0.02, 2]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[13, 48]} />
        <meshStandardMaterial color="#f1ddc0" roughness={0.42} metalness={0.22} />
      </mesh>
      <CameraRig state={state} />
    </Canvas>
  );
}
