'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { colorOf } from './store';

type Props={color:string;temp:number;progressRef?:React.RefObject<number>;explodeRef?:React.RefObject<number>;waterRef?:React.RefObject<number>;draggable?:boolean;film?:boolean};

function lathe(scale=1){
 const pts:[number,number][]=[[0,-1.58],[.5,-1.58],[.72,-1.5],[.79,-1.28],[.8,-.6],[.8,.55],[.77,.95],[.64,1.22],[.44,1.38],[.36,1.48],[.36,1.58]];
 return new THREE.LatheGeometry(pts.map(p=>new THREE.Vector2(p[0]*scale,p[1])),72);
}
function glowTex(){
 const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d')!;
 const g=x.createRadialGradient(128,128,4,128,128,128);g.addColorStop(0,'rgba(94,234,212,.55)');g.addColorStop(.45,'rgba(45,212,191,.18)');g.addColorStop(1,'rgba(45,212,191,0)');
 x.fillStyle=g;x.fillRect(0,0,256,256);return new THREE.CanvasTexture(c);
}
function Rig({color,temp,progressRef,explodeRef,waterRef,drag}:Props&{drag:React.RefObject<{x:number;y:number;vx:number}>}){
 const col=colorOf(color);
 const root=useRef<THREE.Group>(null!);const cap=useRef<THREE.Group>(null!);const sensor=useRef<THREE.Group>(null!);
 const filter=useRef<THREE.Group>(null!);const bodyG=useRef<THREE.Group>(null!);const steel=useRef<THREE.Group>(null!);
 const base=useRef<THREE.Group>(null!);const water=useRef<THREE.Mesh>(null!);const ring1=useRef<THREE.Mesh>(null!);
 const ring2=useRef<THREE.Mesh>(null!);const drops=useRef<THREE.Points>(null!);const bodyMat=useRef<THREE.MeshPhysicalMaterial>(null!);
 const cur=useRef(0);const dragCur=useRef(0);
 const bodyGeo=useMemo(()=>lathe(1),[]);const steelGeo=useMemo(()=>lathe(.88),[]);const glow=useMemo(glowTex,[]);
 const label=useMemo(()=>{const c=document.createElement('canvas');c.width=512;c.height=640;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return{canvas:c,tex:t}},[]);
 useEffect(()=>{
  const x=label.canvas.getContext('2d')!;const W=512,H=640;
  x.clearRect(0,0,W,H);
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'rgba(4,32,36,.92)');g.addColorStop(1,'rgba(6,52,56,.94)');
  x.beginPath();x.roundRect(26,26,W-52,H-52,54);x.fillStyle=g;x.fill();
  x.strokeStyle='rgba(94,234,212,.75)';x.lineWidth=3;x.stroke();
  x.textAlign='center';x.fillStyle='#8ff5e2';x.font='700 34px Manrope, sans-serif';
  x.fillText('H Y D R A P U L S E',W/2,118);
  x.fillStyle='rgba(240,253,250,.72)';x.font='600 25px Manrope, sans-serif';x.fillText('SMART BOTTLE · 750 ml',W/2,160);
  x.fillStyle='#ffffff';x.font='600 168px Fraunces, Georgia, serif';x.fillText(`${Math.round(temp)}°`,W/2,356);
  x.fillStyle=temp<=24?'#5eead4':temp>=36?'#fbbf24':'#a7f3d0';x.font='800 31px Manrope, sans-serif';
  x.fillText(temp<=24?'CRISP & COLD':temp>=36?'WARM & READY':'PERFECT SIP',W/2,418);
  x.fillStyle='rgba(255,255,255,.18)';x.beginPath();x.roundRect(86,468,340,16,8);x.fill();
  x.fillStyle='#2dd4bf';x.beginPath();x.roundRect(86,468,340*.82,16,8);x.fill();
  x.fillStyle='rgba(240,253,250,.8)';x.font='700 24px Manrope, sans-serif';x.fillText('PURITY 98% · DEMO',W/2,532);
  x.fillStyle='rgba(240,253,250,.55)';x.font='600 21px Manrope, sans-serif';x.fillText('tap cap · sip · glow',W/2,574);
  label.tex.needsUpdate=true;
 },[temp,color,label]);
 const dropGeo=useMemo(()=>{
  const n=240,pos=new Float32Array(n*3);
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,r=1.05+Math.random()*1.5;pos[i*3]=Math.cos(a)*r;pos[i*3+1]=-1.8+Math.random()*4.2;pos[i*3+2]=Math.sin(a)*r;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));return g;
 },[]);
 useFrame((state,dtRaw)=>{
  const dt=Math.min(dtRaw,.05),t=state.clock.elapsedTime;
  const target=progressRef?.current??0;
  cur.current=THREE.MathUtils.damp(cur.current,target,4.5,dt);
  const p=cur.current;
  const e=explodeRef?THREE.MathUtils.clamp(explodeRef.current??0,0,1):THREE.MathUtils.smoothstep(p,.68,.92);
  const w=waterRef?THREE.MathUtils.clamp(waterRef.current??.72,0,1):.45+.45*Math.sin(Math.min(p/.65,1)*Math.PI*.5);
  drag.current.x+=drag.current.vx;drag.current.vx*=.94;
  dragCur.current=THREE.MathUtils.damp(dragCur.current,drag.current.x,7,dt);
  const mobile=state.size.width<700;
  root.current.position.y=(mobile&&progressRef?.45*Math.max(0,1-p*2.6):0)+Math.sin(t*1.15)*.07+(progressRef?Math.sin(Math.min(p*1.25,1)*Math.PI)*.22:0)-e*.42;
  root.current.position.x=progressRef&&!mobile?THREE.MathUtils.lerp(0,p<.45?1.15:-1.05,THREE.MathUtils.smoothstep(p,.18,.5))*(1-THREE.MathUtils.smoothstep(p,.66,.85)):0;
  root.current.rotation.y=(progressRef?(-.45+p*2.15)+Math.sin(p*Math.PI)*1.35:Math.sin(t*.38)*.55)+dragCur.current;
  root.current.rotation.x=Math.sin(t*.7)*.035+drag.current.y;
  const s=(mobile?.82:progressRef?1:1.14)*(1-e*.4);root.current.scale.setScalar(s);
  cap.current.position.y=e*1.42;sensor.current.position.y=e*.86;filter.current.position.y=e*.46;
  bodyG.current.position.y=-e*.42;steel.current.position.y=-e*.82;base.current.position.y=-e*.98;
  if(bodyMat.current){bodyMat.current.opacity=1-e*.52;bodyMat.current.transparent=e>.02;}
  const wh=.25+w*1.55;water.current.scale.y=wh;water.current.position.y=-1.5+wh/2;
  ring1.current.rotation.z=t*.22;ring1.current.rotation.x=1.25+Math.sin(t*.5)*.12;
  ring2.current.rotation.z=-t*.16;ring2.current.rotation.x=1.45+Math.cos(t*.4)*.1;
  const pos=drops.current.geometry.attributes.position as THREE.BufferAttribute;
  for(let i=0;i<pos.count;i++){let y=pos.getY(i)+dt*(.22+(i%7)*.035);if(y>2.6)y=-1.85;pos.setY(i,y);}
  pos.needsUpdate=true;
  const cam=state.camera;
  if(progressRef){
   const ang=-.45+p*2.15,rad=(mobile?10.6:9.3)-Math.sin(Math.min(p*1.2,1)*Math.PI)*.85+e*2.1;
   cam.position.x=THREE.MathUtils.damp(cam.position.x,Math.sin(ang)*rad,3.2,dt);
   cam.position.z=THREE.MathUtils.damp(cam.position.z,Math.cos(ang)*rad,3.2,dt);
   cam.position.y=THREE.MathUtils.damp(cam.position.y,.75+Math.sin(p*Math.PI*1.6)*.85,3.2,dt);
  }else{
   cam.position.x=THREE.MathUtils.damp(cam.position.x,state.pointer.x*.7,3,dt);
   cam.position.y=THREE.MathUtils.damp(cam.position.y,.45+state.pointer.y*.45,3,dt);
   cam.position.z=THREE.MathUtils.damp(cam.position.z,mobile?9.6:7.4,3,dt);
  }
  cam.lookAt(0,.05,0);
 });
 return(<>
  <group ref={root}>
   <group ref={bodyG}>
    <mesh geometry={bodyGeo}><meshPhysicalMaterial ref={bodyMat} color={col.hex} roughness={.34} metalness={.12} clearcoat={.85} clearcoatRoughness={.28}/></mesh>
    <mesh ref={water}><cylinderGeometry args={[.68,.68,1,48]}/><meshPhysicalMaterial color="#38e0cf" roughness={.08} transparent opacity={.34} clearcoat={1}/></mesh>
    <mesh position={[0,-.18,0]}><cylinderGeometry args={[.808,.808,1.3,40,1,true,-.64,1.28]}/><meshBasicMaterial map={label.tex} transparent toneMapped={false} side={THREE.DoubleSide}/></mesh>
    <mesh position={[0,1.02,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.765,.028,12,72]}/><meshStandardMaterial color="#5eead4" emissive="#14b8a6" emissiveIntensity={1.5} roughness={.3}/></mesh>
    <mesh position={[0,-1.42,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.74,.035,12,72]}/><meshStandardMaterial color="#d7f7f0" metalness={.85} roughness={.22}/></mesh>
   </group>
   <group ref={steel}><mesh geometry={steelGeo} scale={[1,.96,1]}><meshStandardMaterial color="#d5e6e8" metalness={.92} roughness={.24}/></mesh></group>
   <group ref={filter} position={[0,0,0]}>
    <mesh position={[0,.72,0]}><cylinderGeometry args={[.5,.5,.92,40]}/><meshStandardMaterial color="#e8f6f2" roughness={.55}/></mesh>
    {[.38,.58,.78,.98,1.14].map(y=><mesh key={y} position={[0,y,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.505,.022,10,48]}/><meshStandardMaterial color="#2dd4bf" roughness={.4}/></mesh>)}
   </group>
   <group ref={sensor}>
    <mesh position={[0,1.52,0]}><cylinderGeometry args={[.4,.4,.24,48]}/><meshStandardMaterial color="#123f44" metalness={.6} roughness={.3}/></mesh>
    <mesh position={[0,1.52,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.405,.026,12,56]}/><meshStandardMaterial color="#5eead4" emissive="#2dd4bf" emissiveIntensity={2.2}/></mesh>
   </group>
   <group ref={cap}>
    <mesh position={[0,1.94,0]}><cylinderGeometry args={[.44,.46,.62,56]}/><meshPhysicalMaterial color={col.dark} roughness={.3} metalness={.18} clearcoat={.9}/></mesh>
    <mesh position={[0,2.26,0]}><cylinderGeometry args={[.4,.44,.08,56]}/><meshStandardMaterial color="#0a2e33" metalness={.55} roughness={.28}/></mesh>
    {[1.76,1.9,2.04].map(y=><mesh key={y} position={[0,y,0]} rotation={[Math.PI/2,0,0]}><torusGeometry args={[.462,.011,10,56]}/><meshStandardMaterial color="#5eead4" emissive="#0f766e" emissiveIntensity={.7} roughness={.35}/></mesh>)}
    <mesh position={[0,2.31,0]}><cylinderGeometry args={[.13,.13,.035,32]}/><meshStandardMaterial color="#5eead4" emissive="#2dd4bf" emissiveIntensity={2.6}/></mesh>
   </group>
   <group ref={base}><mesh position={[0,-1.62,0]}><cylinderGeometry args={[.66,.7,.16,56]}/><meshStandardMaterial color="#102f34" metalness={.7} roughness={.3}/></mesh></group>
   <mesh ref={ring1}><torusGeometry args={[1.42,.016,10,110]}/><meshBasicMaterial color="#5eead4" transparent opacity={.5}/></mesh>
   <mesh ref={ring2}><torusGeometry args={[1.68,.011,10,110]}/><meshBasicMaterial color="#99f6e4" transparent opacity={.32}/></mesh>
  </group>
  <points ref={drops} geometry={dropGeo}><pointsMaterial color="#8ff5e2" size={.045} transparent opacity={.75} sizeAttenuation depthWrite={false}/></points>
  <mesh position={[0,-1.86,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[5.4,5.4]}/><meshBasicMaterial map={glow} transparent depthWrite={false}/></mesh>
 </>);
}
export default function BottleCanvas(props:Props){
 const drag=useRef({x:0,y:0,vx:0});const down=useRef<{x:number;y:number}|null>(null);
 const wrapRef=useRef<HTMLDivElement>(null);const [visible,setVisible]=useState(true);
 useEffect(()=>{const el=wrapRef.current;if(!el)return;const io=new IntersectionObserver(e=>setVisible(e[0].isIntersecting),{rootMargin:'120px'});io.observe(el);return()=>io.disconnect()},[]);
 return(<div ref={wrapRef} className="bottle-canvas" role="img" aria-label="HydraPulse smart bottle in 3D. Drag sideways to rotate."
   onPointerDown={e=>{if(props.draggable===false)return;down.current={x:e.clientX,y:e.clientY};(e.target as HTMLElement).setPointerCapture?.(e.pointerId)}}
   onPointerMove={e=>{if(!down.current)return;const dx=e.clientX-down.current.x,dy=e.clientY-down.current.y;down.current={x:e.clientX,y:e.clientY};drag.current.x+=dx*.012;drag.current.vx=dx*.0012;drag.current.y=THREE.MathUtils.clamp(drag.current.y+dy*.002,-.28,.28)}}
   onPointerUp={()=>{down.current=null}} onPointerCancel={()=>{down.current=null}}>
  <Canvas frameloop={visible?'always':'never'} dpr={[1,1.8]} camera={{position:[0,.7,8.6],fov:42}} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}}>
   <ambientLight intensity={.75}/><hemisphereLight args={['#d9fff7','#06383d',1.05]}/>
   <directionalLight position={[5,7,6]} intensity={2.6} color="#fff7e6"/>
   <directionalLight position={[-6,2,-4]} intensity={1.5} color="#2dd4bf"/>
   <pointLight position={[0,3,4]} intensity={30} color="#99f6e4"/>
   <pointLight position={[-3,-2,3]} intensity={12} color="#0ea5a4"/>
   <Rig {...props} drag={drag}/>
  </Canvas>
  {props.draggable!==false&&<span className="drag-hint">Drag to rotate</span>}
 </div>);
}
