"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { film, seg, ease, clamp01 } from "@/lib/film";
import { CITIES } from "@/lib/data";

/* Digital Earth: AI-generated equirectangular map texture (real continent
   shapes, public/earth-texture.webp) wrapped on a sphere. Server markers sit
   at each city's true latitude/longitude; gold pulses = active demo users;
   arcs = encrypted demo routes from the Mumbai hub. All figures illustrative. */

const fresnel = (color: string, power: number, intensity: number) =>
  new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.FrontSide,
    uniforms: { c: { value: new THREE.Color(color) }, p: { value: power }, i: { value: intensity }, o: { value: 1 } },
    vertexShader: `varying vec3 vN; varying vec3 vV;
      void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0);
        vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 c; uniform float p; uniform float i; uniform float o;
      varying vec3 vN; varying vec3 vV;
      void main(){ float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), p);
        gl_FragColor = vec4(c, f * i * o); }`,
  });

const R = 1.55;
/* Soft round sprite for points — default square points read as stray
   grey squares when a star drifts near the camera. */
function dotTexture() {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const x = c.getContext("2d")!;
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.4, "rgba(255,255,255,.85)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c); return t;
}
function latLon(lat: number, lon: number, r: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180, th = ((lon + 180) * Math.PI) / 180;
  return new THREE.Vector3(-r * Math.sin(phi) * Math.cos(th), r * Math.cos(phi), r * Math.sin(phi) * Math.sin(th));
}

function World() {
  const globe = useRef<THREE.Group>(null!);
  const globeSpin = useRef<THREE.Group>(null!);
  const dome = useRef<THREE.Group>(null!);
  const arcA = useRef<THREE.Mesh>(null!);
  const arcB = useRef<THREE.Mesh>(null!);
  const shield = useRef<THREE.Mesh>(null!);
  const markers = useRef<THREE.Group>(null!);
  const pulses = useRef<THREE.Group>(null!);
  const { size } = useThree();
  const mobile = size.width < 700;

  const texState = useRef({ loaded: false, fade: 0 });
  const earthMat = useRef<THREE.MeshStandardMaterial>(null!);
  const smoothP = useRef(0); const time = useRef(0);
  const tmpV = useMemo(() => new THREE.Vector3(), []);
  const assets = useMemo(() => {
    const tex = new THREE.TextureLoader().load("/earth-texture.webp", () => { texState.current.loaded = true; });
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    const dot = dotTexture();

    const SN = mobile ? 500 : 950, sp = new Float32Array(SN * 3);
    for (let i = 0; i < SN; i++) {
      const r = 9 + Math.random() * 14, a = Math.random() * Math.PI * 2, b = Math.acos(2 * Math.random() - 1);
      sp.set([r * Math.sin(b) * Math.cos(a), r * Math.cos(b) * 0.7, r * Math.sin(b) * Math.sin(a) - 6], i * 3);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));

    const DN = mobile ? 700 : 1300, dp = new Float32Array(DN * 3);
    for (let i = 0; i < DN; i++) {
      const y = Math.random(), rad = Math.sqrt(Math.max(0, 1 - y * y)), th = i * 2.399963;
      dp.set([Math.cos(th) * rad * 2.15, y * 1.55, Math.sin(th) * rad * 2.15], i * 3);
    }
    const domeGeo = new THREE.BufferGeometry();
    domeGeo.setAttribute("position", new THREE.BufferAttribute(dp, 3));

    // Encrypted-route arcs: Mumbai hub -> every other server city, plus two
    // inter-city hops. Each arc lifts off the surface like a flight path.
    const hub = CITIES[0];
    const routes: [number, number][] = CITIES.slice(1).map((_, i) => [0, i + 1] as [number, number]);
    routes.push([4, 8], [1, 2]); // Frankfurt->New York, Singapore->Tokyo
    const arcCurves = routes.map(([a, b]) => {
      const va = latLon(CITIES[a].lat, CITIES[a].lon, R * 1.01);
      const vb = latLon(CITIES[b].lat, CITIES[b].lon, R * 1.01);
      const mid = va.clone().add(vb).multiplyScalar(0.5);
      const lift = R * (1.12 + va.distanceTo(vb) * 0.16);
      mid.normalize().multiplyScalar(lift);
      return new THREE.QuadraticBezierCurve3(va, mid, vb);
    });
    const arcGeos = arcCurves.map((c) => new THREE.BufferGeometry().setFromPoints(c.getPoints(48)));
    void hub;

    return {
      tex, dot, starGeo, domeGeo, arcCurves, arcGeos,
      globeMat: fresnel("#2563eb", 3.2, 0.9),
      haloMat: fresnel("#0ea5e9", 2.6, 0.35),
    };
  }, [mobile]);

  const mats = useRef<{ g: THREE.Material[]; d: THREE.Material[] }>({ g: [], d: [] });
  const collect = (grp: THREE.Group | null, key: "g" | "d") => {
    if (!grp || mats.current[key].length) return;
    const set = new Set<THREE.Material>();
    grp.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material | undefined; if (m) { m.transparent = true; set.add(m); } });
    mats.current[key] = [...set].map((m) => { (m as THREE.Material & { userData: { base?: number } }).userData.base = (m as THREE.MeshBasicMaterial).opacity ?? 1; return m; });
  };
  const applyOpacity = (list: THREE.Material[], v: number) => {
    for (const m of list) {
      const base = (m as THREE.Material & { userData: { base?: number } }).userData.base ?? 1;
      const sh = m as THREE.ShaderMaterial;
      if (sh.uniforms?.o) sh.uniforms.o.value = v; else (m as THREE.MeshBasicMaterial).opacity = base * v;
    }
  };

  useFrame((state, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    time.current += dt; /* No clock jump when returning to the tab. */
    /* Scroll progress is damped, so native and touch scroll steps stay smooth too. */
    smoothP.current = THREE.MathUtils.damp(smoothP.current, film.progress, 5.5, dt);
    const p = smoothP.current, t = time.current;
    (window as unknown as { __aegisProgress: number; __aegisDrag: number }).__aegisProgress = p;
    (window as unknown as { __aegisDrag: number }).__aegisDrag = film.dragX;
    collect(globe.current, "g"); collect(dome.current, "d");
    const offX = mobile ? 0 : 1.72, baseScale = mobile ? 0.72 : 1;

    // Digital Earth: hero from the first frame, stays through chapters 1-2,
    // dissolves into the protection dome in chapter 3.
    const gOut = ease(seg(p, 0.68, 0.8));
    const gPresence = 1 - gOut;
    const zoom = ease(seg(p, 0.18, 0.42)); // chapter 1: lean in closer
    globe.current.visible = gPresence > 0.01;
    globe.current.position.set(offX, (mobile ? 1.78 : 0.12) + gOut * 1.3, 0);
    globe.current.scale.setScalar(Math.max(0.001, baseScale * (mobile ? 0.7 : 1.12) * (1 + zoom * 0.14) * (1 - gOut * 0.35)));
    /* Frame-rate-independent inertia (previously a per-frame 0.94, which
       felt different at 120Hz than at 30fps). */
    if (!film.dragging && film.dragVel !== 0) {
      film.dragX += film.dragVel * dt * 60;
      film.dragVel *= Math.exp(-3.7 * dt);
      if (Math.abs(film.dragVel) < 0.0004) film.dragVel = 0;
    }
    // Start facing India/Asia (Mumbai hub), scroll turns the Earth westward.
    globeSpin.current.rotation.y = -3.95 + t * 0.03 + film.dragX + ease(seg(p, 0.1, 0.66)) * 1.55;
    globeSpin.current.rotation.x = 0.2;
    arcA.current.rotation.z = t * 0.4; arcA.current.rotation.x = 1.12 + Math.sin(t * 0.4) * 0.14;
    arcB.current.rotation.z = -t * 0.28; arcB.current.rotation.x = 1.32 + Math.cos(t * 0.33) * 0.12;
    markers.current.children.forEach((s, i) => {
      const k = 1 + Math.sin(t * 3 + i * 1.7) * 0.4;
      s.scale.setScalar(k);
    });
    // Data pulses travelling along the encrypted routes.
    pulses.current.children.forEach((s, i) => {
      const curve = assets.arcCurves[i % assets.arcCurves.length];
      const u = (t * 0.14 + i * 0.23) % 1;
      s.position.copy(curve.getPoint(u, tmpV));
      const fade = Math.sin(u * Math.PI);
      s.scale.setScalar(0.6 + fade * 0.9);
    });
    /* Once the Earth texture arrives, the whole globe fades in gently — no sudden pop. */
    texState.current.fade = THREE.MathUtils.damp(texState.current.fade, texState.current.loaded ? 1 : 0, 3.5, dt);
    applyOpacity(mats.current.g, gPresence * texState.current.fade);

    // Protection dome
    const dIn = ease(seg(p, 0.7, 0.84));
    dome.current.visible = dIn > 0.01;
    dome.current.position.set(offX, (mobile ? 0.72 : -1.15) - (1 - dIn) * 1.4, 0);
    dome.current.scale.setScalar(Math.max(0.001, baseScale * (mobile ? 0.82 : 1) * (0.55 + dIn * 0.5)));
    dome.current.rotation.y = t * 0.1;
    shield.current.rotation.y = t * 0.9; shield.current.rotation.x = Math.sin(t * 0.8) * 0.3;
    shield.current.position.y = 0.72 + Math.sin(t * 1.6) * 0.07;
    applyOpacity(mats.current.d, dIn);

    state.camera.position.z = 7.4 - ease(seg(p, 0.84, 1)) * 0.9;
    state.camera.position.x = Math.sin(t * 0.18) * 0.12;
    state.camera.lookAt(0, 0, 0);
    void clamp01;
  });

  const dragRef = useRef<{ x: number } | null>(null);
  return (
    <>
      <ambientLight intensity={0.85} />
      <pointLight position={[4, 3, 5]} intensity={60} color="#38bdf8" />
      <pointLight position={[-5, -2, 3]} intensity={30} color="#2563eb" />
      <points geometry={assets.starGeo}>
        <pointsMaterial size={0.055} map={assets.dot} alphaMap={assets.dot} color="#93c5fd" transparent opacity={0.8} depthWrite={false} />
      </points>

      {/* DIGITAL EARTH — real map texture, server markers, user pulses, routes */}
      <group ref={globe}>
        <group ref={globeSpin}>
          <mesh renderOrder={1}>
            <sphereGeometry args={[R, 96, 96]} />
            <meshStandardMaterial ref={earthMat} map={assets.tex} emissiveMap={assets.tex} emissive="#7dd3fc"
              emissiveIntensity={0.55} roughness={0.55} metalness={0.15} transparent opacity={1} />
          </mesh>
          {assets.arcGeos.map((g, i) => (
            // @ts-expect-error three line element
            <line key={i} geometry={g} renderOrder={3}>
              <lineBasicMaterial color="#38bdf8" transparent opacity={0.5} blending={THREE.AdditiveBlending} depthWrite={false} />
            </line>
          ))}
          <group ref={pulses}>
            {assets.arcCurves.map((_, i) => (
              <mesh key={i} renderOrder={5}>
                <sphereGeometry args={[0.022, 10, 10]} />
                <meshBasicMaterial color="#fbbf24" transparent opacity={0.95} depthWrite={false} blending={THREE.AdditiveBlending} />
              </mesh>
            ))}
          </group>
          <group ref={markers}>
            {CITIES.map((c, i) => {
              const pos = latLon(c.lat, c.lon, R * 1.015);
              return (
                <group key={c.city} position={pos}>
                  {/* server city core */}
                  <mesh renderOrder={6}>
                    <sphereGeometry args={[i === 0 ? 0.045 : 0.033, 14, 14]} />
                    <meshBasicMaterial color="#e0f2fe" transparent opacity={1} depthWrite={false} blending={THREE.AdditiveBlending} />
                  </mesh>
                  {/* active demo users halo */}
                  <mesh renderOrder={5}>
                    <sphereGeometry args={[0.075, 14, 14]} />
                    <meshBasicMaterial color="#f59e0b" transparent opacity={0.28} depthWrite={false} blending={THREE.AdditiveBlending} />
                  </mesh>
                </group>
              );
            })}
          </group>
        </group>
        <mesh material={assets.globeMat} renderOrder={7}><sphereGeometry args={[R * 1.07, 48, 48]} /></mesh>
        <mesh material={assets.haloMat} renderOrder={0}><sphereGeometry args={[R * 1.22, 40, 40]} /></mesh>
        <mesh ref={arcA}>
          <torusGeometry args={[2.0, 0.016, 10, 150, 4.3]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.8} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        <mesh ref={arcB}>
          <torusGeometry args={[2.22, 0.011, 10, 150, 3.4]} />
          <meshBasicMaterial color="#bae6fd" transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
        {/* invisible drag catcher */}
        <mesh
          onPointerDown={(e) => { if (film.progress < 0.7) { film.dragging = true; film.dragVel = 0; dragRef.current = { x: e.clientX }; (e.target as Element).setPointerCapture(e.pointerId); } }}
          onPointerMove={(e) => { if (film.dragging && dragRef.current) { const dx = e.clientX - dragRef.current.x; dragRef.current.x = e.clientX; film.dragX += dx * 0.006; film.dragVel = dx * 0.006; } }}
          onPointerUp={() => { film.dragging = false; dragRef.current = null; }}
          onPointerCancel={() => { film.dragging = false; dragRef.current = null; }}
        >
          <sphereGeometry args={[2.05, 16, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>

      {/* PROTECTION DOME */}
      <group ref={dome}>
        <points geometry={assets.domeGeo}>
          <pointsMaterial size={0.05} map={assets.dot} alphaMap={assets.dot} color="#7dd3fc" transparent opacity={0.8} depthWrite={false} blending={THREE.AdditiveBlending} />
        </points>
        <mesh>
          <sphereGeometry args={[2.15, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshBasicMaterial color="#2563eb" wireframe transparent opacity={0.16} depthWrite={false} side={THREE.DoubleSide} />
        </mesh>
        {[2.15, 1.6, 1.05].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.02 + i * 0.015, 0]}>
            <torusGeometry args={[r, 0.016, 8, 120]} />
            <meshBasicMaterial color={i === 0 ? "#38bdf8" : "#2563eb"} transparent opacity={0.75 - i * 0.18} blending={THREE.AdditiveBlending} depthWrite={false} />
          </mesh>
        ))}
        <mesh ref={shield} position={[0, 0.72, 0]}>
          <icosahedronGeometry args={[0.34, 0]} />
          <meshStandardMaterial color="#0ea5e9" emissive="#0369a1" emissiveIntensity={1.6} roughness={0.2} metalness={0.5} flatShading transparent opacity={0.96} />
        </mesh>
        {CITIES.slice(0, 6).map((c, i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh key={c.city} position={[Math.cos(a) * 1.35, 0.16, Math.sin(a) * 1.35]}>
              <sphereGeometry args={[0.05, 12, 12]} />
              <meshBasicMaterial color="#bae6fd" transparent opacity={0.95} blending={THREE.AdditiveBlending} depthWrite={false} />
            </mesh>
          );
        })}
      </group>
    </>
  );
}

export default function AegisScene() {
  const [live, setLive] = useState(true);
  const host = useRef<HTMLDivElement>(null);
  const [mobile] = useState(() => typeof window !== "undefined" && matchMedia("(max-width:760px)").matches);
  useEffect(() => {
    let vis = !document.hidden, near = true;
    const apply = () => setLive(vis && near);
    const onVis = () => { vis = !document.hidden; apply(); };
    document.addEventListener("visibilitychange", onVis);
    const io = new IntersectionObserver((es) => { near = es[0].isIntersecting; apply(); }, { rootMargin: "120px" });
    if (host.current) io.observe(host.current);
    return () => { document.removeEventListener("visibilitychange", onVis); io.disconnect(); };
  }, []);
  return (
    <div ref={host} style={{ position: "absolute", inset: 0 }}>
    <Canvas
      frameloop={live ? "always" : "never"}
      dpr={mobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 7.4], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ touchAction: "pan-y" }}
      onCreated={() => { film.firstFrame = true; }}
    >
      <World />
    </Canvas>
    </div>
  );
}
