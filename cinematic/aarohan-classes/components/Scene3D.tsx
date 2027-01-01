'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useMemo, useRef } from 'react';
import * as THREE from 'three';

const INDIGO = '#4F46E5', INDIGO2 = '#6C60EB', TEAL = '#0D9488', TEAL2 = '#14B8A6', AMBER = '#F59E0B', AMBER2 = '#FBBF24', CREAM = '#FFF8EA', INK = '#23265C';

function cardTexture(big: string, small: string, accent: string) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 340;
  const x = c.getContext('2d')!;
  x.fillStyle = '#FFFFFF'; x.beginPath(); x.roundRect(6, 6, 500, 328, 42); x.fill();
  x.strokeStyle = accent; x.lineWidth = 10; x.beginPath(); x.roundRect(14, 14, 484, 312, 36); x.stroke();
  x.fillStyle = accent; x.beginPath(); x.roundRect(44, 40, 92, 14, 7); x.fill();
  x.fillStyle = INK; x.textAlign = 'center';
  x.font = '700 118px Georgia, serif'; x.fillText(big, 256, 196);
  x.font = '700 40px Inter, sans-serif'; x.fillStyle = '#4B5178'; x.fillText(small, 256, 272);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 4; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function globeTexture() {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 512;
  const x = c.getContext('2d')!;
  const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#3730A3'); g.addColorStop(.55, INDIGO); g.addColorStop(1, TEAL);
  x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  x.fillStyle = '#5EEAD4';
  const blobs: [number, number, number][] = [[180,150,90],[250,240,60],[470,130,80],[540,230,95],[700,160,110],[790,300,55],[120,330,45],[900,180,70],[640,360,48],[380,330,42]];
  blobs.forEach(([bx, by, r], i) => {
    x.beginPath();
    for (let a = 0; a <= Math.PI * 2 + .1; a += .5) {
      const rr = r * (0.72 + 0.38 * Math.abs(Math.sin(a * 2.3 + i * 1.7)));
      const px = bx + Math.cos(a) * rr * 1.35, py = by + Math.sin(a) * rr * .8;
      a === 0 ? x.moveTo(px, py) : x.lineTo(px, py);
    }
    x.closePath(); x.globalAlpha = .9; x.fill(); x.globalAlpha = 1;
  });
  x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2;
  for (let i = 1; i < 6; i++) { x.beginPath(); x.moveTo(0, i * 512 / 6); x.lineTo(1024, i * 512 / 6); x.stroke(); }
  for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(i * 1024 / 12, 0); x.lineTo(i * 1024 / 12, 512); x.stroke(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
function pageTexture(title: string) {
  const c = document.createElement('canvas'); c.width = 512; c.height = 640;
  const x = c.getContext('2d')!;
  x.fillStyle = '#FFFCF2'; x.fillRect(0, 0, 512, 640);
  x.fillStyle = INDIGO; x.font = '700 54px Georgia, serif'; x.textAlign = 'center'; x.fillText(title, 256, 100);
  x.fillStyle = AMBER; x.fillRect(196, 128, 120, 8);
  x.fillStyle = 'rgba(75,81,120,.55)';
  for (let i = 0; i < 9; i++) x.fillRect(70, 190 + i * 46, 372 - (i % 3) * 56, 13);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const STEPS = 16;
const stepPos = (i: number) => new THREE.Vector3(0, i * 0.44, 6 - i * 1.12);

function Building({ pos, w, h, d, color, roof }: any) {
  const windows = useMemo(() => {
    const arr: any[] = [];
    const cols = Math.max(2, Math.floor(w / 1.15)), rows = Math.max(2, Math.floor(h / 1.25));
    for (let r = 0; r < rows; r++) for (let cI = 0; cI < cols; cI++)
      arr.push({ x: -w / 2 + (cI + .5) * (w / cols), y: -h / 2 + (r + .55) * (h / rows), lit: (r * 7 + cI * 3) % 4 !== 0, warm: (r + cI) % 3 === 0 });
    return arr;
  }, [w, h]);
  return (
    <group position={pos}>
      <mesh castShadow receiveShadow><boxGeometry args={[w, h, d]} /><meshStandardMaterial color={color} roughness={.75} /></mesh>
      <mesh position={[0, h / 2 + .28, 0]} castShadow><boxGeometry args={[w + .7, .55, d + .7]} /><meshStandardMaterial color={roof} roughness={.6} /></mesh>
      {windows.map((wn, i) => (
        <mesh key={i} position={[wn.x, wn.y, d / 2 + .03]}>
          <planeGeometry args={[.62, .82]} />
          <meshStandardMaterial color={wn.lit ? (wn.warm ? '#FDE68A' : '#C7D2FE') : '#8A90C8'} emissive={wn.lit ? (wn.warm ? AMBER : INDIGO2) : '#000000'} emissiveIntensity={wn.lit ? .55 : 0} roughness={.3} />
        </mesh>
      ))}
    </group>
  );
}

function Tree({ pos, s = 1 }: any) {
  return (
    <group position={pos} scale={s}>
      <mesh position={[0, .7, 0]} castShadow><cylinderGeometry args={[.13, .2, 1.4, 8]} /><meshStandardMaterial color="#8A5A33" roughness={.9} /></mesh>
      <mesh position={[0, 2.05, 0]} castShadow><sphereGeometry args={[1.05, 20, 16]} /><meshStandardMaterial color={TEAL} roughness={.85} /></mesh>
      <mesh position={[.55, 2.7, .2]} castShadow><sphereGeometry args={[.72, 18, 14]} /><meshStandardMaterial color={TEAL2} roughness={.85} /></mesh>
      <mesh position={[-.6, 2.55, -.15]} castShadow><sphereGeometry args={[.6, 18, 14]} /><meshStandardMaterial color="#0F766E" roughness={.85} /></mesh>
    </group>
  );
}

function BookStack({ pos, rot = 0, s = 1 }: any) {
  const cols = [INDIGO, TEAL, AMBER, '#DB2777'];
  return (
    <group position={pos} rotation={[0, rot, 0]} scale={s}>
      {cols.map((c, i) => (
        <group key={i} position={[0, .16 + i * .32, 0]} rotation={[0, (i - 1.5) * .16, 0]}>
          <mesh castShadow><boxGeometry args={[1.5 - i * .12, .3, 1.05 - i * .06]} /><meshStandardMaterial color={c} roughness={.55} /></mesh>
          <mesh position={[.06, 0, 0]}><boxGeometry args={[1.42 - i * .12, .22, .97 - i * .06]} /><meshStandardMaterial color={CREAM} roughness={.9} /></mesh>
        </group>
      ))}
    </group>
  );
}

function OpenBook({ pos, s = 1 }: any) {
  const lt = useMemo(() => pageTexture('Aarohan'), []);
  const rt = useMemo(() => pageTexture('Manzil'), []);
  return (
    <group position={pos} scale={s} rotation={[-.32, 0, 0]}>
      <mesh position={[-1.02, 0, 0]} rotation={[0, 0, .1]} castShadow><boxGeometry args={[2.05, .16, 2.7]} /><meshStandardMaterial color={INDIGO} roughness={.5} /></mesh>
      <mesh position={[1.02, 0, 0]} rotation={[0, 0, -.1]} castShadow><boxGeometry args={[2.05, .16, 2.7]} /><meshStandardMaterial color={INDIGO} roughness={.5} /></mesh>
      <mesh position={[-.98, .13, 0]} rotation={[-Math.PI / 2, 0, .1]}><planeGeometry args={[1.9, 2.55]} /><meshStandardMaterial map={lt} roughness={.9} /></mesh>
      <mesh position={[.98, .13, 0]} rotation={[-Math.PI / 2, 0, -.1]}><planeGeometry args={[1.9, 2.55]} /><meshStandardMaterial map={rt} roughness={.9} /></mesh>
    </group>
  );
}

function Atom({ pos, s = 1, speed = 1 }: any) {
  const g = useRef<any>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed;
    if (g.current) { g.current.rotation.y = t * .45; g.current.position.y = pos[1] + Math.sin(t * 1.3) * .16; }
  });
  return (
    <group ref={g} position={pos} scale={s}>
      <mesh castShadow><sphereGeometry args={[.42, 24, 18]} /><meshStandardMaterial color={AMBER} emissive={AMBER} emissiveIntensity={.55} roughness={.3} /></mesh>
      <mesh position={[.38, .3, .1]}><sphereGeometry args={[.26, 18, 14]} /><meshStandardMaterial color={INDIGO2} emissive={INDIGO} emissiveIntensity={.4} /></mesh>
      <mesh position={[-.36, -.28, -.08]}><sphereGeometry args={[.26, 18, 14]} /><meshStandardMaterial color={TEAL2} emissive={TEAL} emissiveIntensity={.4} /></mesh>
      {[0, Math.PI / 3, -Math.PI / 3].map((r, i) => (
        <group key={i} rotation={[Math.PI / 2.4, 0, r]}>
          <mesh><torusGeometry args={[1.55, .035, 10, 90]} /><meshStandardMaterial color={i === 1 ? TEAL2 : INDIGO2} emissive={i === 1 ? TEAL : INDIGO} emissiveIntensity={.5} /></mesh>
          <mesh position={[1.55, 0, 0]}><sphereGeometry args={[.15, 16, 12]} /><meshStandardMaterial color={AMBER2} emissive={AMBER} emissiveIntensity={.9} /></mesh>
        </group>
      ))}
    </group>
  );
}

const CARDS: [string, string, string][] = [
  ['π ≈ 3.14', 'MATHS', INDIGO], ['H₂O', 'CHEMISTRY', TEAL], ['E = mc²', 'PHYSICS', AMBER],
  ['∫ dx', 'CALCULUS', INDIGO], ['DNA', 'BIOLOGY', TEAL], ['x² + y²', 'GEOMETRY', AMBER],
  ['F = ma', 'PHYSICS', INDIGO], ['√x', 'MATHS', TEAL],
];
function FormulaCards() {
  const group = useRef<any>(null);
  const textures = useMemo(() => CARDS.map(([b, s, a]) => cardTexture(b, s, a)), []);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    group.current?.children.forEach((m: any, i: number) => {
      m.position.y = m.userData.y + Math.sin(t * 1.1 + i * 1.4) * .17;
      m.quaternion.copy(state.camera.quaternion);
    });
  });
  return (
    <group ref={group}>
      {textures.map((tex, i) => {
        const step = 2 + i * 1.8;
        const p = stepPos(Math.min(step, STEPS - 1));
        const side = i % 2 === 0 ? -1 : 1;
        const pos: [number, number, number] = [side * 4.1, p.y + 2.1, p.z];
        return (
          <mesh key={i} position={pos} userData={{ y: pos[1] }}>
            <planeGeometry args={[1.85, 1.23]} />
            <meshBasicMaterial map={tex} transparent />
          </mesh>
        );
      })}
    </group>
  );
}

function Particles({ count = 420 }: { count?: number }) {
  const ref = useRef<any>(null);
  const { positions, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3); const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - .5) * 30;
      positions[i * 3 + 1] = Math.random() * 15;
      positions[i * 3 + 2] = 12 - Math.random() * 34;
      speeds[i] = .25 + Math.random() * .7;
    }
    return { positions, speeds };
  }, [count]);
  useFrame((_, dt) => {
    const arr = ref.current.geometry.attributes.position.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] += speeds[i] * dt;
      arr[i * 3] += Math.sin(arr[i * 3 + 1] * .8 + i) * dt * .22;
      if (arr[i * 3 + 1] > 15.5) arr[i * 3 + 1] = -.3;
    }
    ref.current.geometry.attributes.position.needsUpdate = true;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={.11} color={AMBER2} transparent opacity={.75} depthWrite={false} sizeAttenuation />
    </points>
  );
}

function Campus() {
  const summit = stepPos(STEPS - 1);
  return (
    <group>
      {/* plaza */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.62, -4]} receiveShadow>
        <circleGeometry args={[30, 56]} /><meshStandardMaterial color="#E4E7FF" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.6, 8]}>
        <ringGeometry args={[4.6, 5.05, 56]} /><meshStandardMaterial color={AMBER2} roughness={.7} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.59, 8]}>
        <ringGeometry args={[6.4, 6.62, 56]} /><meshStandardMaterial color={TEAL2} roughness={.7} />
      </mesh>
      <mesh position={[0, -.55, 9.5]} receiveShadow><boxGeometry args={[6.4, .18, 6]} /><meshStandardMaterial color="#F1E9FF" roughness={.95} /></mesh>

      {/* staircase — the aarohan */}
      {Array.from({ length: STEPS }).map((_, i) => {
        const p = stepPos(i);
        const t = i / (STEPS - 1);
        return (
          <group key={i}>
            <mesh position={[0, p.y - .32, p.z]} castShadow receiveShadow>
              <boxGeometry args={[5.4, .64, 1.24]} />
              <meshStandardMaterial color={new THREE.Color('#FFFFFF').lerp(new THREE.Color('#DDD6FE'), t)} roughness={.65} />
            </mesh>
            <mesh position={[0, p.y + .015, p.z + .56]}>
              <boxGeometry args={[5.4, .05, .12]} />
              <meshStandardMaterial color={i % 3 === 0 ? AMBER2 : i % 3 === 1 ? TEAL2 : INDIGO2} emissive={i % 3 === 0 ? AMBER : i % 3 === 1 ? TEAL : INDIGO} emissiveIntensity={.65} />
            </mesh>
            {i % 3 === 0 && [-3.05, 3.05].map(x => (
              <group key={x} position={[x, p.y, p.z]}>
                <mesh position={[0, .75, 0]} castShadow><cylinderGeometry args={[.06, .08, 1.5, 8]} /><meshStandardMaterial color={INK} roughness={.5} /></mesh>
                <mesh position={[0, 1.62, 0]}><sphereGeometry args={[.19, 16, 12]} /><meshStandardMaterial color="#FEF3C7" emissive={AMBER} emissiveIntensity={1.15} /></mesh>
              </group>
            ))}
          </group>
        );
      })}
      {/* sloped side rails */}
      {[-2.85, 2.85].map(x => {
        const a = stepPos(0), b = stepPos(STEPS - 1);
        const len = a.distanceTo(b);
        const mid = a.clone().add(b).multiplyScalar(.5);
        const ang = Math.atan2(b.y - a.y, a.z - b.z);
        return (
          <mesh key={x} position={[x, mid.y + .95, mid.z]} rotation={[Math.PI / 2 - ang, 0, 0]} castShadow>
            <cylinderGeometry args={[.045, .045, len, 10]} /><meshStandardMaterial color={INDIGO2} roughness={.35} metalness={.35} />
          </mesh>
        );
      })}

      {/* summit platform, arch, dome, open book, atom */}
      <mesh position={[0, summit.y - .35, summit.z - 3.4]} castShadow receiveShadow>
        <cylinderGeometry args={[5.6, 6.1, .8, 40]} /><meshStandardMaterial color="#FFFFFF" roughness={.6} />
      </mesh>
      <mesh position={[0, summit.y + .08, summit.z - 3.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.7, 5.05, 48]} /><meshStandardMaterial color={AMBER2} emissive={AMBER} emissiveIntensity={.35} />
      </mesh>
      {[-3.6, 3.6].map(x => (
        <group key={x} position={[x, summit.y, summit.z - 5.6]}>
          <mesh position={[0, 2.4, 0]} castShadow><cylinderGeometry args={[.42, .5, 4.8, 14]} /><meshStandardMaterial color={CREAM} roughness={.55} /></mesh>
          <mesh position={[0, 4.95, 0]} castShadow><boxGeometry args={[1.25, .35, 1.25]} /><meshStandardMaterial color={AMBER} roughness={.5} /></mesh>
          <mesh position={[0, .18, 0]}><boxGeometry args={[1.3, .36, 1.3]} /><meshStandardMaterial color={TEAL} roughness={.5} /></mesh>
        </group>
      ))}
      <mesh position={[0, summit.y + 5.45, summit.z - 5.6]} castShadow>
        <boxGeometry args={[8.6, .65, 1.5]} /><meshStandardMaterial color={INDIGO} roughness={.5} />
      </mesh>
      <mesh position={[0, summit.y + 6.35, summit.z - 5.6]} castShadow>
        <sphereGeometry args={[1.7, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color={TEAL} roughness={.35} metalness={.15} />
      </mesh>
      <mesh position={[0, summit.y + 8.35, summit.z - 5.6]}>
        <sphereGeometry args={[.3, 18, 14]} /><meshStandardMaterial color={AMBER2} emissive={AMBER} emissiveIntensity={1.2} />
      </mesh>
      <OpenBook pos={[0, summit.y + .75, summit.z - 2.6]} s={1.05} />
      <Atom pos={[0, summit.y + 3.6, summit.z - 2.6]} s={.92} />

      {/* campus buildings */}
      <Building pos={[-14, 2.2, -3]} w={6} h={5.6} d={5} color="#FFFFFF" roof={INDIGO} />
      <Building pos={[14.5, 1.9, -2]} w={5.4} h={5} d={5} color="#FFF7E6" roof={TEAL} />
      <Building pos={[-13, 4.2, -8]} w={6.4} h={9.6} d={5.4} color="#EEF0FF" roof={AMBER} />
      <Building pos={[13, 3.6, -7]} w={6} h={8.4} d={5.4} color="#FFFFFF" roof={INDIGO} />
      <Building pos={[-13.5, 5.6, -17]} w={7} h={12.4} d={6} color="#FFF7E6" roof={TEAL} />
      <Building pos={[13.5, 5, -16]} w={6.6} h={11.2} d={6} color="#EEF0FF" roof={AMBER} />

      {/* trees, books, flags */}
      <Tree pos={[-5.6, -.6, 9]} s={1.15} /><Tree pos={[5.6, -.6, 9.5]} s={1.3} />
      <Tree pos={[-6.2, -.6, -1]} /><Tree pos={[6.2, -.6, -2]} s={1.1} />
      <Tree pos={[-6.4, -.6, -11]} s={1.25} /><Tree pos={[6.4, -.6, -12]} />
      <BookStack pos={[-4.6, -.6, 6.5]} rot={.4} s={1.25} />
      <BookStack pos={[4.7, -.6, 5.6]} rot={-.5} s={1.05} />
      <BookStack pos={[-4.4, 2.15, -2.2]} rot={.25} s={.8} />
      <BookStack pos={[4.5, 4.35, -7.4]} rot={-.3} s={.75} />
      {[-7.8, 7.8].map((x, i) => (
        <group key={x} position={[x, -.6, 11.5]}>
          <mesh position={[0, 2.6, 0]}><cylinderGeometry args={[.05, .05, 5.2, 8]} /><meshStandardMaterial color={INK} /></mesh>
          <mesh position={[i === 0 ? .75 : -.75, 4.55, 0]}><boxGeometry args={[1.5, .85, .05]} /><meshStandardMaterial color={i === 0 ? INDIGO : TEAL} roughness={.7} /></mesh>
        </group>
      ))}
      <FormulaCards />
      <Particles />
    </group>
  );
}

function CameraRig({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  const { camera, size } = useThree();
  const curves = useMemo(() => ({
    pos: new THREE.CatmullRomCurve3([
      new THREE.Vector3(12.5, 4.6, 28),
      new THREE.Vector3(11.5, 3.8, 16),
      new THREE.Vector3(10.5, 5.6, 6),
      new THREE.Vector3(9.5, 8.2, -2),
      new THREE.Vector3(8.5, 10.6, -1),
    ]),
    look: new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.4, 3.6, -6),
      new THREE.Vector3(1.4, 3.8, -8),
      new THREE.Vector3(1.2, 5, -11),
      new THREE.Vector3(1, 6.6, -14),
      new THREE.Vector3(0.8, 7.4, -15.5),
    ]),
  }), []);
  const cur = useRef({ p: 0, look: new THREE.Vector3(0, 3.2, -6) });
  useFrame((state, dt) => {
    const target = THREE.MathUtils.clamp(progressRef.current, 0, 1);
    cur.current.p = THREE.MathUtils.damp(cur.current.p, target, 3.2, dt);
    const p = cur.current.p;
    const eased = p; // curve itself smooths; scrub already eased by damp
    const pos = curves.pos.getPoint(eased);
    const mobile = size.width < 760;
    if (mobile) { pos.x *= 1.02; pos.z += 8; pos.y += 1.6; }
    // gentle breathing sway, never a jhatka
    pos.y += Math.sin(state.clock.elapsedTime * .5) * .12;
    camera.position.copy(pos);
    const look = curves.look.getPoint(eased);
    cur.current.look.lerp(look, 1 - Math.exp(-4 * dt));
    camera.lookAt(cur.current.look);
    (window as any).__aarohanProgress = p;
  });
  return null;
}

export function CampusCanvas({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  return (
    <Canvas shadows dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }} camera={{ fov: 46, near: .1, far: 140, position: [12.5, 4.6, 28] }}>
      <fog attach="fog" args={['#F3EFFF', 34, 78]} />
      <hemisphereLight args={['#FFF3D9', '#C7D2FE', .95]} />
      <directionalLight position={[14, 20, 10]} intensity={2.5} color="#FFE3B3" castShadow
        shadow-mapSize={[1536, 1536]} shadow-camera-left={-22} shadow-camera-right={22} shadow-camera-top={24} shadow-camera-bottom={-14} shadow-bias={-0.0004} />
      <directionalLight position={[-12, 10, -14]} intensity={.7} color="#A5B4FC" />
      <pointLight position={[0, 11, -14]} intensity={60} color={AMBER2} distance={30} />
      <Suspense fallback={null}>
        <Campus />
        <CameraRig progressRef={progressRef} />
      </Suspense>
    </Canvas>
  );
}

/* ---------------- drag lab ---------------- */
function LabObject({ mode, rotRef }: { mode: string; rotRef: React.MutableRefObject<{ x: number; y: number; vx: number; vy: number }> }) {
  const g = useRef<any>(null);
  const tex = useMemo(() => globeTexture(), []);
  useFrame((state, dt) => {
    const r = rotRef.current;
    if (Math.abs(r.vx) > .0001 || Math.abs(r.vy) > .0001) { r.y += r.vx; r.x += r.vy; r.vx *= .94; r.vy *= .94; }
    else r.y += dt * .22;
    r.x = THREE.MathUtils.clamp(r.x, -.9, .9);
    if (g.current) {
      g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, r.y, 8, dt);
      g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, r.x, 8, dt);
      g.current.position.y = Math.sin(state.clock.elapsedTime * 1.1) * .14;
    }
    (window as any).__aarohanDrag = r.y;
  });
  return (
    <group ref={g}>
      {mode === 'globe' && (
        <group>
          <mesh castShadow><sphereGeometry args={[2.15, 48, 36]} /><meshStandardMaterial map={tex} roughness={.42} /></mesh>
          <mesh><sphereGeometry args={[2.22, 28, 20]} /><meshBasicMaterial color="#5EEAD4" wireframe transparent opacity={.16} /></mesh>
          {[0, .9, 1.8].map((r, i) => (
            <group key={i} rotation={[Math.PI / 2.25, 0, r]}>
              <mesh><torusGeometry args={[3.05, .022, 8, 110]} /><meshStandardMaterial color={i === 1 ? AMBER2 : '#A5B4FC'} emissive={i === 1 ? AMBER : INDIGO} emissiveIntensity={.6} /></mesh>
              <mesh position={[3.05, 0, 0]}><sphereGeometry args={[.13, 14, 10]} /><meshStandardMaterial color="#fff" emissive={AMBER2} emissiveIntensity={1} /></mesh>
            </group>
          ))}
          <mesh position={[0, -2.85, 0]}><cylinderGeometry args={[.09, .09, 1.1, 10]} /><meshStandardMaterial color={AMBER} metalness={.5} roughness={.3} /></mesh>
          <mesh position={[0, -3.45, 0]}><cylinderGeometry args={[1.05, 1.3, .28, 32]} /><meshStandardMaterial color={INK} roughness={.4} /></mesh>
        </group>
      )}
      {mode === 'atom' && <Atom pos={[0, 0, 0]} s={1.75} speed={1.25} />}
      {mode === 'book' && (
        <group>
          <OpenBook pos={[0, -.4, 0]} s={1.35} />
          <Atom pos={[0, 2.15, 0]} s={.62} speed={1.4} />
          <BookStack pos={[-2.6, -1.9, .4]} rot={.5} s={.95} />
          <BookStack pos={[2.6, -1.9, .2]} rot={-.4} s={.85} />
        </group>
      )}
    </group>
  );
}

export function LabCanvas({ mode, rotRef }: { mode: string; rotRef: React.MutableRefObject<any> }) {
  return (
    <Canvas shadows dpr={[1, 1.8]} gl={{ antialias: true, alpha: true }} camera={{ fov: 42, position: [0, .6, 10.5] }}>
      <ambientLight intensity={.75} />
      <directionalLight position={[6, 9, 7]} intensity={2.2} color="#FFE3B3" castShadow />
      <pointLight position={[-7, 3, 5]} intensity={42} color={TEAL2} distance={26} />
      <pointLight position={[7, -3, 5]} intensity={34} color={INDIGO2} distance={26} />
      <Suspense fallback={null}>
        <LabObject mode={mode} rotRef={rotRef} />
        <group position={[0, -5.5, -5]} scale={.62}><Particles count={150} /></group>
      </Suspense>
    </Canvas>
  );
}
