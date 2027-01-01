'use client';
import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

type LiquidKey = 'amber' | 'rose' | 'emerald';
const LIQUIDS: Record<LiquidKey, { label: string; color: number; css: string; price: number }> = {
  amber: { label: 'Amber Oud', color: 0xd98a1f, css: 'radial-gradient(circle at 35% 30%,#ffd98a,#c97b12 70%)', price: 4999 },
  rose: { label: 'Gulab Noir', color: 0xb83a5e, css: 'radial-gradient(circle at 35% 30%,#ffb3c6,#a12547 70%)', price: 5499 },
  emerald: { label: 'Emerald Vetiver', color: 0x1f8a5b, css: 'radial-gradient(circle at 35% 30%,#9fe8c3,#14663f 70%)', price: 5999 },
};
const CAPS = [
  { key: 'gold', label: '24K Gold Cap', color: 0xc9a24b, metal: 1, rough: 0.22, price: 0 },
  { key: 'silver', label: 'Silver Cap', color: 0xd8d8dc, metal: 1, rough: 0.16, price: 500 },
  { key: 'matte', label: 'Matte Black', color: 0x17171a, metal: 0.4, rough: 0.55, price: 300 },
] as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a));
const ease = (t: number) => t * t * (3 - 2 * t);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function Film() {
  const stageRef = useRef<HTMLDivElement>(null);
  const seqRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);
  const [liquid, setLiquid] = useState<LiquidKey>('amber');
  const [cap, setCap] = useState<(typeof CAPS)[number]['key']>('gold');
  const [name, setName] = useState('NOORÉ');
  const [toast, setToast] = useState('');
  const stateRef = useRef({ liquid: 'amber' as LiquidKey, cap: 'gold' as string, name: 'NOORÉ', dragRot: 0 });
  stateRef.current.liquid = liquid;
  stateRef.current.cap = cap;
  stateRef.current.name = name;

  const price = LIQUIDS[liquid].price + (CAPS.find((c) => c.key === cap)?.price ?? 0) + (name.trim() && name.trim() !== 'NOORÉ' ? 499 : 0);

  useEffect(() => {
    const stage = stageRef.current!;
    const seqCanvas = seqRef.current!;
    const isMobile = window.innerWidth < 820;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lenis = new Lenis({ duration: reduced ? 0 : 1.25, smoothWheel: !reduced });
    lenis.on('scroll', ScrollTrigger.update);
    const rafLenis = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(rafLenis);
    gsap.ticker.lagSmoothing(0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.6 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    stage.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0908, 0.045);
    const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 60);
    camera.position.set(0, 0.4, 11);

    // Environment reflections (procedural gradient env, no external HDR)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x14100a);
    const strip = (x: number, y: number, z: number, w: number, h: number, c: number, i: number) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c }));
      m.material.color.multiplyScalar(i);
      m.position.set(x, y, z); m.lookAt(0, 0, 0); envScene.add(m);
    };
    strip(-6, 4, 2, 3, 9, 0xffd98a, 6);
    strip(6, 2, -2, 2, 8, 0xc9a24b, 4);
    strip(0, 7, 0, 8, 2, 0xfff2d8, 3);
    strip(0, -6, 3, 10, 3, 0x5a421a, 2);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;

    const key = new THREE.DirectionalLight(0xffe3ae, 3.2); key.position.set(-5, 6, 5); scene.add(key);
    const rim = new THREE.PointLight(0xc9a24b, 60, 30); rim.position.set(4, 2, -5); scene.add(rim);
    const glow = new THREE.PointLight(0xff9d2e, 14, 9); glow.position.set(0, -0.4, 1.6); scene.add(glow);
    scene.add(new THREE.AmbientLight(0x2a2118, 1.4));

    // Floor reflection disc
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(4.4, 64),
      new THREE.MeshStandardMaterial({ color: 0x100d0a, metalness: 0.9, roughness: 0.32 })
    );
    floor.rotation.x = -Math.PI / 2; floor.position.y = -2.05; scene.add(floor);
    const halo = new THREE.Mesh(
      new THREE.RingGeometry(1.5, 2.6, 64),
      new THREE.MeshBasicMaterial({ color: 0xc9a24b, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
    );
    halo.rotation.x = -Math.PI / 2; halo.position.y = -2.03; scene.add(halo);

    // Golden dust particles
    const pCount = isMobile ? 260 : 650;
    const pGeo = new THREE.BufferGeometry();
    const pos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
      color: 0xe8c97a, size: 0.035, transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    scene.add(particles);

    // ---- Bottle (procedural premium lathe + separate parts for exploded view) ----
    const bottle = new THREE.Group();
    scene.add(bottle);
    const parts: Record<string, THREE.Object3D> = {};
    const baseY: Record<string, number> = {};

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf5e8cf, metalness: 0, roughness: 0.06,
      transmission: isMobile ? 0.55 : 0.92, thickness: 1.4, ior: 1.5,
      transparent: true, opacity: isMobile ? 0.82 : 1, envMapIntensity: 1.6,
      clearcoat: 1, clearcoatRoughness: 0.08,
    });
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: LIQUIDS.amber.color, roughness: 0.15, metalness: 0,
      transmission: 0.35, thickness: 2.2, emissive: 0x7a3d05, emissiveIntensity: 0.55,
      transparent: true, opacity: 0.96, envMapIntensity: 1.1,
    });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xc9a24b, metalness: 1, roughness: 0.22, envMapIntensity: 1.8 });
    const darkMetal = new THREE.MeshStandardMaterial({ color: 0x2a2a2e, metalness: 0.9, roughness: 0.35 });

    const profile = (pts: [number, number][]) => pts.map(([x, y]) => new THREE.Vector2(x, y));
    const glassPts = profile([[0.01, -2], [0.95, -2], [1.12, -1.82], [1.16, -1.2], [1.16, 0.35], [1.05, 0.85], [0.62, 1.18], [0.42, 1.34], [0.42, 1.52], [0.01, 1.52]]);
    const glass = new THREE.Mesh(new THREE.LatheGeometry(glassPts, 72), glassMat);
    glass.name = 'GlassBody';
    const liquidPts = profile([[0.01, -1.92], [0.88, -1.92], [1.02, -1.76], [1.05, -1.2], [1.05, 0.1], [0.95, 0.55], [0.01, 0.62]]);
    const liquidMesh = new THREE.Mesh(new THREE.LatheGeometry(liquidPts, 64), liquidMat);
    liquidMesh.name = 'Liquid';
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.34, 48), goldMat);
    neck.position.y = 1.66; neck.name = 'NeckRing';
    const spray = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 0.42, 48), darkMetal);
    spray.position.y = 2.0; spray.name = 'SprayPump';
    const capGroup = new THREE.Group(); capGroup.name = 'Cap';
    const capMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.62, 1.05, 64), goldMat);
    capMesh.position.y = 2.62;
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.58, 0.1, 64), goldMat);
    capTop.position.y = 3.18;
    capGroup.add(capMesh, capTop);

    // Label with live name (canvas texture)
    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 512; labelCanvas.height = 640;
    const labelTex = new THREE.CanvasTexture(labelCanvas);
    labelTex.colorSpace = THREE.SRGBColorSpace;
    const drawLabel = (text: string) => {
      const c = labelCanvas.getContext('2d')!;
      c.clearRect(0, 0, 512, 640);
      const g = c.createLinearGradient(0, 0, 0, 640);
      g.addColorStop(0, '#171208'); g.addColorStop(1, '#0d0a06');
      c.fillStyle = g; c.fillRect(0, 0, 512, 640);
      c.strokeStyle = '#c9a24b'; c.lineWidth = 3; c.strokeRect(26, 26, 460, 588);
      c.strokeStyle = 'rgba(201,162,75,.45)'; c.lineWidth = 1; c.strokeRect(40, 40, 432, 560);
      c.fillStyle = '#c9a24b'; c.textAlign = 'center';
      c.font = '600 30px Georgia'; c.fillText('A T E L I E R', 256, 120);
      c.fillStyle = '#f3ead9';
      const t = (text || 'NOORÉ').toUpperCase().slice(0, 14);
      c.font = `600 ${t.length > 8 ? 54 : 72}px Georgia`;
      c.fillText(t, 256, 330);
      c.fillStyle = '#c9a24b'; c.fillRect(176, 368, 160, 2);
      c.font = 'italic 34px Georgia'; c.fillStyle = '#e8c97a';
      c.fillText('Amber Oud', 256, 440);
      c.font = '24px Georgia'; c.fillStyle = 'rgba(243,234,217,.65)';
      c.fillText('PARFUM · 100 ML', 256, 540);
      labelTex.needsUpdate = true;
    };
    drawLabel('NOORÉ');
    const label = new THREE.Mesh(
      new THREE.CylinderGeometry(1.175, 1.175, 1.5, 48, 1, true, -0.62, 1.24),
      new THREE.MeshStandardMaterial({ map: labelTex, metalness: 0.35, roughness: 0.4 })
    );
    label.position.y = -0.55; label.name = 'Label';

    [glass, liquidMesh, neck, spray, capGroup, label].forEach((o) => {
      bottle.add(o); parts[o.name] = o; baseY[o.name] = o.position.y;
    });
    bottle.position.y = -0.55;

    // Try Blender GLB; if present and valid, swap in (materials by object name)
    let glbUsed = false;
    const draco = new DRACOLoader();
    draco.setDecoderPath('/draco/');
    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(draco);
    gltfLoader.load('/models/bottle.glb', (gltf) => {
      try {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const scale = 5.2 / Math.max(size.y, 0.001);
        model.scale.setScalar(scale);
        const center = box.getCenter(new THREE.Vector3());
        model.position.set(-center.x * scale, -box.min.y * scale - 2.55, -center.z * scale);
        let named = 0;
        model.traverse((o) => {
          if ((o as THREE.Mesh).isMesh) {
            const n = o.name;
            if (/glass/i.test(n)) (o as THREE.Mesh).material = glassMat;
            else if (/liquid/i.test(n)) (o as THREE.Mesh).material = liquidMat;
            else if (/cap|neck/i.test(n)) (o as THREE.Mesh).material = goldMat;
            else if (/spray/i.test(n)) (o as THREE.Mesh).material = darkMetal;
            else if (/label/i.test(n)) (o as THREE.Mesh).material = label.material;
            if (n) { parts[n] = o; baseY[n] = o.position.y; named++; }
          }
        });
        if (named >= 3) {
          bottle.children.slice().forEach((c) => bottle.remove(c));
          bottle.add(model);
          glbUsed = true;
          (window as unknown as { __glbUsed?: boolean }).__glbUsed = true;
        }
      } catch { /* procedural bottle stays */ }
    }, undefined, () => { /* no GLB yet, procedural stays */ });

    // ---- Scene 4 image sequence (Canvas, frame-accurate scroll) ----
    const seqCount = isMobile ? 60 : 90;
    const seqDir = isMobile ? 'mobile' : 'desktop';
    const frames: (HTMLImageElement | null)[] = new Array(seqCount).fill(null);
    let framesLoaded = 0;
    const loadFrame = (i: number) => {
      if (frames[i]) return;
      const img = new Image();
      img.src = `/sequences/${seqDir}/frame-${String(i).padStart(3, '0')}.webp`;
      img.onload = () => { frames[i] = img; framesLoaded++; };
      img.onerror = () => { framesLoaded++; };
    };
    for (let i = 0; i < seqCount; i += 4) loadFrame(i);
    const seqCtx = seqCanvas.getContext('2d')!;
    const drawSeq = (idx: number) => {
      const w = seqCanvas.width = window.innerWidth;
      const h = seqCanvas.height = window.innerHeight;
      let img: HTMLImageElement | null = null;
      for (let d = 0; d < seqCount; d++) {
        if (frames[idx - d]) { img = frames[idx - d]; break; }
        if (frames[idx + d]) { img = frames[idx + d]; break; }
      }
      seqCtx.fillStyle = '#070605'; seqCtx.fillRect(0, 0, w, h);
      if (!img) return;
      const s = Math.max(w / img.width, h / img.height);
      const dw = img.width * s, dh = img.height * s;
      seqCtx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };

    // Loading progress = real asset progress (frames stride + first render)
    let progress = 0;
    const loadStart = performance.now();
    const loadTick = window.setInterval(() => {
      const target = Math.min(1, framesLoaded / Math.ceil(seqCount / 4));
      const elapsed = (performance.now() - loadStart) / 2400;
      progress = Math.min(1, Math.max(progress + 0.05, Math.min(elapsed, 0.35 + target * 0.65)));
      if (elapsed >= 1) progress = 1;
      setLoaded(Math.round(progress * 100));
      if (progress >= 1) {
        window.clearInterval(loadTick);
        setReady(true);
        for (let i = 0; i < seqCount; i++) loadFrame(i);
      }
    }, 60);

    // Scroll progress
    gsap.registerPlugin(ScrollTrigger);
    const scroll = { p: 0 };
    const st = ScrollTrigger.create({
      trigger: '.film', start: 'top top', end: 'bottom bottom', scrub: 0.6,
      onUpdate: (self) => { scroll.p = self.progress; },
    });

    // Drag rotate (configurator + anywhere on stage right side)
    let dragging = false, lastX = 0, dragVel = 0;
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest('.panel,button,a,input,.drawer,.nav')) return;
      dragging = true; lastX = e.clientX;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX; lastX = e.clientX;
      stateRef.current.dragRot += dx * 0.012;
      dragVel = dx * 0.012;
    };
    const onUp = () => { dragging = false; };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    let mx = 0, my = 0;
    const onMouse = (e: MouseEvent) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse);

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    let lastName = 'NOORÉ';
    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const p = scroll.p;
      const s = stateRef.current;

      // Live configurator materials
      const liq = LIQUIDS[s.liquid];
      liquidMat.color.setHex(liq.color);
      liquidMat.emissive.setHex(liq.color).multiplyScalar(0.35);
      const capDef = CAPS.find((c) => c.key === s.cap) ?? CAPS[0];
      goldMat.color.setHex(capDef.color);
      goldMat.metalness = capDef.metal;
      goldMat.roughness = capDef.rough;
      if (s.name !== lastName) { lastName = s.name; drawLabel(s.name); }

      if (!dragging) { s.dragRot += dragVel; dragVel *= 0.94; }

      // Scene mapping
      const dolly = ease(seg(p, 0, 0.16));            // Scene 1
      const orbit = ease(seg(p, 0.16, 0.38));         // Scene 2
      const explode = ease(seg(p, 0.4, 0.56)) * (1 - ease(seg(p, 0.6, 0.68))); // Scene 3
      const filmIn = ease(seg(p, 0.62, 0.68));
      const filmOut = ease(seg(p, 0.8, 0.86));
      const filmP = seg(p, 0.64, 0.84);               // Scene 4
      const config = ease(seg(p, 0.84, 0.94));        // Scene 5

      const camZ = lerp(11.5, 7.4, dolly) + explode * 2.4 - config * 0.7;
      const camY = lerp(0.9, 0.25, dolly) + orbit * 0.7 - explode * 0.3;
      const orbitAngle = orbit * Math.PI * 2 + explode * 0.6;
      const bottleX = lerp(0, isMobile ? 0 : -1.55, ease(seg(p, 0.14, 0.3))) + explode * (isMobile ? 0 : -0.4) + config * (isMobile ? 0 : -2.9);
      const bottleY = -0.55 + Math.sin(t * 0.8) * 0.05 + explode * -0.25 + (isMobile ? config * 1.15 : 0);

      camera.position.set(Math.sin(orbitAngle * 0.22) * 1.6 + mx * 0.35, camY - my * 0.25, camZ);
      camera.lookAt(bottleX * 0.55, 0.1, 0);

      bottle.position.x = bottleX;
      bottle.position.y = bottleY;
      bottle.rotation.y = orbitAngle + s.dragRot + mx * 0.08 + Math.sin(t * 0.35) * 0.04;
      bottle.rotation.x = my * 0.03;
      const bs = lerp(0.92, 1, dolly) * (isMobile ? 0.82 : 1);
      bottle.scale.setScalar(bs);

      // Exploded view offsets
      const ex: Record<string, number> = { Cap: 1.9, SprayPump: 1.25, NeckRing: 0.72, GlassBody: 0, Liquid: -0.15, Label: 0 };
      Object.entries(parts).forEach(([n, o]) => {
        const keyName = Object.keys(ex).find((k) => n.toLowerCase().includes(k.toLowerCase())) ?? n;
        o.position.y = (baseY[n] ?? 0) + (ex[keyName] ?? 0) * explode;
      });
      if (parts.Label) parts.Label.position.z = explode * 0.85;

      // Light journey
      const lightAngle = orbit * Math.PI * 2;
      rim.position.set(Math.sin(lightAngle) * 6, 2.4, Math.cos(lightAngle) * 6 - 2);
      glow.intensity = 10 + dolly * 16 + Math.sin(t * 1.6) * 2.5;
      key.intensity = 1.1 + dolly * 2.6;
      halo.material && ((halo.material as THREE.MeshBasicMaterial).opacity = 0.08 + dolly * 0.14);
      particles.rotation.y = t * 0.016;
      particles.position.y = Math.sin(t * 0.22) * 0.18;
      floor.position.x = bottleX; halo.position.x = bottleX;

      // Sequence overlay
      const seqOpacity = filmIn * (1 - filmOut);
      seqCanvas.style.opacity = String(seqOpacity);
      if (seqOpacity > 0.01) {
        drawSeq(Math.min(seqCount - 1, Math.floor(filmP * seqCount)));
      }
      bottle.visible = seqOpacity < 0.98;

      renderer.render(scene, camera);
    };
    animate();

    // Text line + counter sync
    const lineEls = Array.from(document.querySelectorAll<HTMLElement>('.lines p'));
    const counterEls = Array.from(document.querySelectorAll<HTMLElement>('.counter b'));
    const syncTick = window.setInterval(() => {
      const p = scroll.p;
      const active = Math.floor(seg(p, 0.18, 0.38) * 3.999);
      lineEls.forEach((el, i) => el.classList.toggle('on', i <= active && p > 0.15));
      counterEls.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const v = Math.round(target * ease(seg(p, 0.2, 0.4)));
        el.textContent = String(v);
      });
    }, 90);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(loadTick);
      window.clearInterval(syncTick);
      st.kill();
      gsap.ticker.remove(rafLenis);
      lenis.destroy();
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('mousemove', onMouse);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      stage.removeChild(renderer.domElement);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pickFragrance = (k: LiquidKey) => {
    setLiquid(k);
    document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
    setToast(`${LIQUIDS[k].label} bottle me load ho gayi`);
    window.setTimeout(() => setToast(''), 3200);
  };

  return (
    <>
      <div className={`loader${ready ? ' done' : ''}`} aria-hidden={ready}>
        <div className="name">NOORÉ</div>
        <div className="bar"><i style={{ width: `${loaded}%` }} /></div>
        <div className="pct">{loaded}% · KHUSHBOO TAIYAR HO RAHI HAI</div>
      </div>

      <div className="stage" ref={stageRef} />
      <canvas className="seqcanvas" ref={seqRef} />
      <div className="vignette" />

      <main className="film">
        <section className="scene hero-copy" style={{ position: 'relative' }}>
          <div className="inner">
            <p className="kicker">NOORÉ Atelier · Parfum</p>
            <h1 className="h-big">KHUSHBOO,<br /><em>jo yaad rahe</em></h1>
            <p className="lead" style={{ margin: '24px auto 0' }}>
              Andhere se roshni tak ka safar. Scroll karo — bottle ghoomegi, roshni uske gird safar karegi.
            </p>
          </div>
          <div className="scrollhint">Scroll<i /></div>
        </section>

        <section className="scene" style={{ alignItems: 'flex-end', textAlign: 'right' }}>
          <div className="inner">
            <p className="kicker">Roshni ka safar</p>
            <div className="lines">
              <p>Haath se bani bottle</p>
              <p>24 karat gold cap</p>
              <p>40 din ka intezaar, har boond me</p>
            </div>
            <div className="counters" style={{ justifyContent: 'flex-end' }}>
              <div className="counter"><b data-target="40">0</b><span>Din ka intezaar</span></div>
              <div className="counter"><b data-target="12">0</b><span>Khushboo notes</span></div>
              <div className="counter"><b data-target="100">0</b><span>% Natural</span></div>
            </div>
            <p style={{ marginTop: 18, fontSize: 11, letterSpacing: '.2em', color: 'rgba(243,234,217,.45)' }}>DEMO COPY</p>
          </div>
        </section>

        <section className="scene" style={{ alignItems: 'flex-end' }}>
          <div className="inner">
            <p className="kicker">Notes ka dhamaka</p>
            <h2 className="h-mid">Har hisse me<br /><em className="serif" style={{ color: '#e8c97a' }}>ek kahani</em></h2>
            <div className="notecards">
              {[
                ['Oud', 'Gehra, garam, purana darakht.'],
                ['Gulab', 'Subah ki pehli pankhudi.'],
                ['Kesar', 'Sunehri, naram, mehenga.'],
                ['Amber', 'Shaam ki roshni, band boond me.'],
              ].map(([t, d]) => (
                <div className="notecard" key={t}>
                  <svg viewBox="0 0 24 24"><path d="M12 21c-5-3-8-7-8-12 3 0 6 1 8 3 2-2 5-3 8-3 0 5-3 9-8 12z" /><path d="M12 21V9" /></svg>
                  <h4>{t}</h4><p>{d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="scene hero-copy">
          <div className="inner">
            <p className="kicker">Ek boond</p>
            <h2 className="h-mid">Boond girti hai,<br />leher <em className="serif" style={{ color: '#e8c97a' }}>bolti hai</em></h2>
            <p className="lead" style={{ margin: '20px auto 0' }}>Scroll se film chalegi, ulta scroll karoge to ulta chalegi — frame by frame, bina jhatke.</p>
          </div>
        </section>

        <section className="scene config" id="configurator">
          <div className="panel">
            <h3>Apni bottle banao</h3>
            <p className="sub">Drag karke ghumao · Live badlo</p>
            <p className="optlabel">Khushboo — {LIQUIDS[liquid].label}</p>
            <div className="swatches">
              {(Object.keys(LIQUIDS) as LiquidKey[]).map((k) => (
                <button key={k} className={`swatch${liquid === k ? ' on' : ''}`} onClick={() => setLiquid(k)} aria-label={LIQUIDS[k].label}>
                  <i style={{ background: LIQUIDS[k].css }} />
                </button>
              ))}
            </div>
            <p className="optlabel">Cap</p>
            <div className="chips">
              {CAPS.map((c) => (
                <button key={c.key} className={`chip${cap === c.key ? ' on' : ''}`} onClick={() => setCap(c.key)}>{c.label}</button>
              ))}
            </div>
            <p className="optlabel">Label par naam</p>
            <input className="nameinput" value={name} maxLength={14}
              onChange={(e) => setName(e.target.value)} placeholder="Apna naam likho" aria-label="Label par naam" />
            <div className="price">
              <span style={{ fontSize: 11, letterSpacing: '.28em', textTransform: 'uppercase', color: 'rgba(243,234,217,.55)' }}>Demo price</span>
              <b>₹{price.toLocaleString('en-IN')}</b>
            </div>
            <button className="cta" style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => { setToast('Demo order note ho gaya — asal order Contact page se'); window.setTimeout(() => setToast(''), 3600); }}>
              Ye bottle meri hai
            </button>
            <p className="draghint">Bottle ko drag karke ghumao</p>
          </div>
        </section>
      </main>

      <section className="collection">
        <p className="kicker">Collection</p>
        <h2 className="h-mid">Teen khushboo,<br />teen <em className="serif" style={{ color: '#e8c97a' }}>mood</em></h2>
        <div className="cards">
          {(Object.keys(LIQUIDS) as LiquidKey[]).map((k) => (
            <article className="card" key={k}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                const rx = ((e.clientY - r.top) / r.height - 0.5) * -10;
                const ry = ((e.clientX - r.left) / r.width - 0.5) * 12;
                e.currentTarget.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
              }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ''; }}>
              <div className="orb" style={{ background: LIQUIDS[k].css }} />
              <h3>{LIQUIDS[k].label}</h3>
              <p>{k === 'amber' ? 'Oud, amber aur shaam ki garam roshni.' : k === 'rose' ? 'Gulab, kesar aur naram muskurahat.' : 'Vetiver, haryali aur thandi subah.'}</p>
              <div className="row">
                <b>₹{LIQUIDS[k].price.toLocaleString('en-IN')}</b>
                <button onClick={() => pickFragrance(k)}>Bottle me dekho</button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <div className={`toast${toast ? ' show' : ''}`}>{toast}</div>
    </>
  );
}
