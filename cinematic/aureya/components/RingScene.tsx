"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { film, drag, gemState, GEMS } from "@/lib/film";

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = THREE.MathUtils.lerp;

const BG_STOPS: [number, THREE.Color][] = [
  [0, new THREE.Color("#150e07")],
  [0.16, new THREE.Color("#2b1f11")],
  [0.34, new THREE.Color("#f4ecdc")],
  [0.78, new THREE.Color("#f6efe0")],
  [1, new THREE.Color("#efe2c8")],
];
function bgAt(p: number, out: THREE.Color) {
  for (let i = 1; i < BG_STOPS.length; i++) {
    if (p <= BG_STOPS[i][0]) {
      const [p0, c0] = BG_STOPS[i - 1];
      const [p1, c1] = BG_STOPS[i];
      out.copy(c0).lerp(c1, ease(clamp01((p - p0) / (p1 - p0))));
      return out;
    }
  }
  return out.copy(BG_STOPS[BG_STOPS.length - 1][1]);
}

function makeGlowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 128);
  g.addColorStop(0, "rgba(255,214,150,0.85)");
  g.addColorStop(0.4, "rgba(220,175,105,0.32)");
  g.addColorStop(1, "rgba(220,175,105,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

function GemMesh({ scale = 1, material }: { scale?: number; material?: THREE.Material }) {
  const own = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#eef4ff", flatShading: true, roughness: 0.04, metalness: 0.05,
    transparent: true, opacity: 0.95, envMapIntensity: 2.6, clearcoat: 1,
  }), []);
  const mat = material ?? own;
  return (
    <group scale={scale}>
      <mesh position={[0, 0.13, 0]} material={mat}>
        <cylinderGeometry args={[0.34, 0.5, 0.26, 8, 1]} />
      </mesh>
      <mesh position={[0, -0.27, 0]} rotation={[Math.PI, 0, Math.PI / 8]} material={mat}>
        <coneGeometry args={[0.5, 0.56, 8, 1]} />
      </mesh>
      <mesh position={[0, 0.265, 0]} rotation={[-Math.PI / 2, 0, Math.PI / 8]} material={mat}>
        <circleGeometry args={[0.34, 8]} />
      </mesh>
    </group>
  );
}

const goldProps = { color: "#c9a45c", metalness: 1, roughness: 0.22, envMapIntensity: 1.7 } as const;
const goldBright = { color: "#e3c07a", metalness: 1, roughness: 0.13, envMapIntensity: 2.0 } as const;

function Sparkles({ count, radius, color, size, matRef }: {
  count: number; radius: number; color: string; size: number;
  matRef: React.RefObject<THREE.PointsMaterial | null>;
}) {
  const geo = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius * (0.45 + Math.random() * 0.85);
      const th = Math.random() * Math.PI * 2;
      const ph = Math.acos(2 * Math.random() - 1);
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) * 0.8;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, [count, radius]);
  return (
    <points geometry={geo}>
      <pointsMaterial ref={matRef} color={color} size={size} sizeAttenuation transparent opacity={0.8}
        blending={THREE.AdditiveBlending} depthWrite={false} />
    </points>
  );
}

function Rig({ mobile, onReady }: { mobile: boolean; onReady: () => void }) {
  const { scene, camera, gl } = useThree();
  const ring = useRef<THREE.Group>(null);
  const bandG = useRef<THREE.Group>(null);
  const settingG = useRef<THREE.Group>(null);
  const gemG = useRef<THREE.Group>(null);
  const necklace = useRef<THREE.Group>(null);
  const earrings = useRef<THREE.Group>(null);
  const rays = useRef<THREE.Group>(null);
  const keyLight = useRef<THREE.DirectionalLight>(null);
  const gemMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: GEMS.diamond.color, emissive: GEMS.diamond.emissive, emissiveIntensity: 0.4,
    flatShading: true, roughness: 0.04, metalness: 0.05, transparent: true, opacity: 0.96,
    envMapIntensity: 2.7, clearcoat: 1,
  }), []);
  const sparkMat = useRef<THREE.PointsMaterial>(null);
  const dustMat = useRef<THREE.PointsMaterial>(null);
  const glowMat = useRef<THREE.MeshBasicMaterial>(null);
  const ready = useRef(false);
  const tmpColor = useMemo(() => new THREE.Color(), []);
  const gemColor = useMemo(() => new THREE.Color(GEMS.diamond.color), []);
  const gemEmissive = useMemo(() => new THREE.Color(GEMS.diamond.emissive), []);
  const glowTex = useMemo(() => (typeof document !== "undefined" ? makeGlowTexture() : null), []);

  useMemo(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.background = new THREE.Color("#150e07");
  }, [gl, scene]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    film.current += (film.target - film.current) * (1 - Math.exp(-dt * 4.2));
    const p = film.current;
    const t = state.clock.elapsedTime;
    if (!ready.current) { ready.current = true; onReady(); }

    bgAt(p, tmpColor);
    (scene.background as THREE.Color).copy(tmpColor);

    // drag damping
    drag.rotY += (drag.targetY - drag.rotY) * (1 - Math.exp(-dt * 7));
    drag.rotX += (drag.targetX - drag.rotX) * (1 - Math.exp(-dt * 7));

    const hero = ease(seg(p, 0, 0.15));
    const orbit = ease(seg(p, 0.15, 0.38));
    const explode = ease(seg(p, 0.4, 0.5)) * (1 - ease(seg(p, 0.56, 0.65)));
    const collect = ease(seg(p, 0.6, 0.7)) * (1 - ease(seg(p, 0.8, 0.89)));
    const finale = ease(seg(p, 0.84, 0.96));

    // camera dolly / orbit / pull-back
    const camZ = lerp(11.5, 7.6, hero) + orbit * -0.3 + explode * 2.4 + collect * 1.7 - finale * 0.5;
    camera.position.set(
      Math.sin(orbit * Math.PI * 0.5) * 0.7 * (1 - collect) ,
      lerp(0.9, 0.25, hero) + explode * 0.35,
      camZ
    );
    camera.lookAt(0, 0.15, 0);

    if (ring.current) {
      const baseScale = mobile ? 0.78 : 0.92;
      const s = baseScale * lerp(0.7, 1, hero) * (1 - collect * (mobile ? 0.3 : 0.18)) * (1 - finale * 0.22);
      ring.current.scale.setScalar(s);
      ring.current.position.x = mobile ? 0 : -1.85 * collect;
      ring.current.position.y = Math.sin(t * 0.7) * 0.06 + (1 - orbit) * 0.55 + (mobile ? 1.05 * collect + Math.max(0, orbit - collect - finale) * 1.05 : 0) + finale * 0.5;
      ring.current.rotation.y = orbit * Math.PI * 2 + drag.rotY + Math.sin(t * 0.25) * 0.05;
      ring.current.rotation.x = lerp(0.32, 0.1, hero) + explode * 0.38 + drag.rotX;
    }
    if (gemG.current) gemG.current.position.y = 1.62 + explode * 1.25;
    if (settingG.current) settingG.current.position.y = explode * 0.5;
    if (bandG.current) bandG.current.position.y = -explode * 0.85;

    // gem colour live-switch (lerped, never a jump)
    const target = GEMS[gemState.key];
    gemColor.lerp(tmpColor.set(target.color), 1 - Math.exp(-dt * 5));
    gemEmissive.lerp(tmpColor.set(target.emissive), 1 - Math.exp(-dt * 5));
    gemMaterial.color.copy(gemColor);
    gemMaterial.emissive.copy(gemEmissive);
    gemMaterial.emissiveIntensity = 0.2 + Math.sin(t * 2.2) * 0.06 + hero * 0.14;
    if (sparkMat.current) {
      sparkMat.current.opacity = (0.25 + hero * 0.75) * (0.65 + 0.35 * Math.sin(t * 3.1));
      sparkMat.current.color.copy(gemColor).lerp(tmpColor.set("#ffffff"), 0.55);
    }
    if (dustMat.current) dustMat.current.opacity = 0.16 + hero * 0.3;
    if (glowMat.current) glowMat.current.opacity = 0.25 + hero * 0.55 + finale * 0.2;
    if (keyLight.current) keyLight.current.intensity = lerp(0.4, 2.6, hero);

    if (rays.current) {
      const rayO = (ease(seg(p, 0.17, 0.3)) * (1 - ease(seg(p, 0.44, 0.56))) + finale * 0.8) * 0.055;
      rays.current.rotation.z = t * 0.03 + orbit * 0.8;
      rays.current.children.forEach((c) => {
        const m = (c as THREE.Mesh).material as THREE.MeshBasicMaterial;
        m.opacity = rayO;
      });
      rays.current.visible = rayO > 0.004;
    }

    const slide = collect;
    if (necklace.current) {
      necklace.current.visible = slide > 0.01;
      necklace.current.position.set(mobile ? -0.98 : 0.05, mobile ? 0.72 : 1.05, lerp(-2.4, 0, slide));
      necklace.current.scale.setScalar(Math.max(0.001, (mobile ? 0.45 : 0.72) * slide));
      necklace.current.rotation.y = Math.sin(t * 0.5) * 0.22;
    }
    if (earrings.current) {
      earrings.current.visible = slide > 0.01;
      earrings.current.position.set(mobile ? 0.98 : 0.1, mobile ? 0.78 : -1.5, lerp(-2.4, 0, slide));
      earrings.current.scale.setScalar(Math.max(0.001, (mobile ? 0.48 : 0.8) * slide));
      earrings.current.rotation.y = Math.sin(t * 0.6 + 1) * 0.25;
    }
  });

  const halo = useMemo(() => Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return [Math.cos(a) * 0.56, Math.sin(a) * 0.56] as const;
  }), []);

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight ref={keyLight} position={[4, 6, 5]} intensity={0.4} color="#ffe9c4" />
      <pointLight position={[-5, 2, -3]} intensity={18} color="#c9a45c" />
      <pointLight position={[0, -3, 4]} intensity={7} color="#fff3dd" />

      {/* halo glow behind ring */}
      <mesh position={[0, 0.3, -1.6]}>
        <planeGeometry args={[9, 9]} />
        <meshBasicMaterial ref={glowMat} map={glowTex ?? undefined} transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} />
      </mesh>

      {/* light rays */}
      <group ref={rays} position={[0, 0.4, -1.1]}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <mesh key={i} rotation={[0, 0, (i / 6) * Math.PI * 2]} position={[0, 0, 0]}>
            <coneGeometry args={[0.16, 8.5, 12, 1, true]} />
            <meshBasicMaterial color="#e8c987" transparent opacity={0} depthWrite={false} blending={THREE.AdditiveBlending} side={THREE.DoubleSide} />
          </mesh>
        ))}
      </group>

      {/* THE RING */}
      <group ref={ring}>
        <group ref={bandG}>
          <mesh>
            <torusGeometry args={[1.18, 0.165, 40, 110]} />
            <meshStandardMaterial {...goldProps} />
          </mesh>
          {/* pavé shoulders */}
          {[-1, 1].map((side) =>
            [0, 1, 2].map((i) => {
              const a = Math.PI / 2 + side * (0.42 + i * 0.3);
              return (
                <mesh key={`${side}-${i}`} position={[Math.cos(a) * 1.18, Math.sin(a) * 1.18, 0.15]}>
                  <octahedronGeometry args={[0.075]} />
                  <meshPhysicalMaterial color="#eef4ff" flatShading roughness={0.05} metalness={0.1} envMapIntensity={2.6} />
                </mesh>
              );
            })
          )}
        </group>

        <group ref={settingG}>
          {/* basket + prongs */}
          <mesh position={[0, 1.28, 0]}>
            <cylinderGeometry args={[0.3, 0.17, 0.3, 24]} />
            <meshStandardMaterial {...goldBright} />
          </mesh>
          {[0.32, -0.32].map((x) =>
            [0.32, -0.32].map((z) => (
              <mesh key={`${x}-${z}`} position={[x * 0.92, 1.52, z * 0.92]} rotation={[z * 0.35, 0, -x * 0.35]}>
                <cylinderGeometry args={[0.035, 0.05, 0.42, 10]} />
                <meshStandardMaterial {...goldBright} />
              </mesh>
            ))
          )}
          {/* halo of small stones */}
          {halo.map(([x, z], i) => (
            <mesh key={i} position={[x, 1.34, z]}>
              <octahedronGeometry args={[0.07]} />
              <meshPhysicalMaterial color="#f4f8ff" flatShading roughness={0.05} metalness={0.1} envMapIntensity={2.4} />
            </mesh>
          ))}
        </group>

        <group ref={gemG} position={[0, 1.62, 0]}>
          <GemMesh material={gemMaterial} />
          <Sparkles count={mobile ? 70 : 130} radius={0.95} color="#ffffff" size={0.045} matRef={sparkMat} />
        </group>
      </group>

      {/* NECKLACE (collection scene) */}
      <group ref={necklace} visible={false}>
        <mesh rotation={[0, 0, Math.PI * 0.98]}>
          <torusGeometry args={[1.05, 0.032, 12, 90, Math.PI * 1.04]} />
          <meshStandardMaterial {...goldBright} />
        </mesh>
        {Array.from({ length: 9 }, (_, i) => {
          const a = Math.PI + (i / 8) * Math.PI;
          return (
            <mesh key={i} position={[Math.cos(a) * 1.05, Math.sin(a) * 1.05, 0]}>
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshStandardMaterial {...goldProps} />
            </mesh>
          );
        })}
        <group position={[0, -1.28, 0]}>
          <mesh position={[0, 0.32, 0]}>
            <torusGeometry args={[0.11, 0.03, 10, 24]} />
            <meshStandardMaterial {...goldBright} />
          </mesh>
          <GemMesh scale={0.62} />
        </group>
      </group>

      {/* EARRINGS (collection scene) */}
      <group ref={earrings} visible={false}>
        {[-0.55, 0.55].map((x) => (
          <group key={x} position={[x, 0, 0]}>
            <mesh>
              <torusGeometry args={[0.34, 0.045, 14, 48]} />
              <meshStandardMaterial {...goldProps} />
            </mesh>
            <mesh position={[0, -0.52, 0]}>
              <cylinderGeometry args={[0.028, 0.028, 0.22, 8]} />
              <meshStandardMaterial {...goldBright} />
            </mesh>
            <group position={[0, -0.88, 0]}>
              <GemMesh scale={0.5} />
            </group>
          </group>
        ))}
      </group>

      {/* gold dust */}
      <group position={[0, 0, -0.6]}>
        <Sparkles count={mobile ? 130 : 300} radius={4.6} color="#d9b878" size={0.035} matRef={dustMat} />
      </group>
    </>
  );
}

export default function RingScene({ mobile, onReady }: { mobile: boolean; onReady: () => void }) {
  return (
    <Canvas
      dpr={[1, mobile ? 1.6 : 2]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0.9, 11.5], fov: mobile ? 46 : 40, near: 0.1, far: 60 }}
    >
      <Rig mobile={mobile} onReady={onReady} />
    </Canvas>
  );
}
