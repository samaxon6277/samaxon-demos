'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

function useStudioEnv(){
 const {gl,scene}=useThree();
 useEffect(()=>{
  const pmrem=new THREE.PMREMGenerator(gl);
  const env=pmrem.fromScene(new RoomEnvironment(),.04);
  scene.environment=env.texture;
  (scene as THREE.Scene & {environmentIntensity?:number}).environmentIntensity=.85;
  return()=>{scene.environment=null;env.texture.dispose();pmrem.dispose();};
 },[gl,scene]);
}
const YAXIS=new THREE.Vector3(0,1,0);
type Fish={off:THREE.Vector3;vel:THREE.Vector3};
const SATS=[
 {key:'ring',base:new THREE.Vector3(0,0,0),sense:2.5},
 {key:'violet',base:new THREE.Vector3(1.55,1.05,-.4),sense:1.15},
 {key:'hex',base:new THREE.Vector3(-1.6,-.95,.2),sense:1.2},
];
function Orb({color,temp}:{color:string;temp?:number}){
 useStudioEnv();
 const g=useRef<THREE.Group>(null!); const mat=useRef<THREE.MeshPhysicalMaterial>(null!); const time=useRef(0);
 const satRefs=useRef<Record<string,THREE.Group|null>>({});
 const {gl,camera}=useThree();
 const target=useRef(new THREE.Color(color)); target.current.set(color);
 const pointer=useRef({x:0,y:0,active:false,burst:0});
 const fish=useRef<Record<string,Fish>>({});
 const tmp=useMemo(()=>({ray:new THREE.Raycaster(),plane:new THREE.Plane(new THREE.Vector3(0,0,1),0),
  hit:new THREE.Vector3(),dir:new THREE.Vector3(),tan:new THREE.Vector3(),ndc:new THREE.Vector2(),wb:new THREE.Vector3(),lo:new THREE.Vector3(),mo:new THREE.Vector3()}),[]);
 useEffect(()=>{
  const el=gl.domElement;
  const set=(e:PointerEvent)=>{
   const r=el.getBoundingClientRect();
   const inside=e.clientX>r.left-70&&e.clientX<r.right+70&&e.clientY>r.top-70&&e.clientY<r.bottom+70;
   pointer.current.active=inside&&r.bottom>0&&r.top<innerHeight;
   pointer.current.x=((e.clientX-r.left)/r.width)*2-1;
   pointer.current.y=-((e.clientY-r.top)/r.height)*2+1;
  };
  const move=(e:PointerEvent)=>set(e);
  const down=(e:PointerEvent)=>{set(e);if(pointer.current.active)pointer.current.burst=1;};
  addEventListener('pointermove',move,{passive:true});
  addEventListener('pointerdown',down,{passive:true});
  return()=>{removeEventListener('pointermove',move);removeEventListener('pointerdown',down);};
 },[gl]);
 useFrame((s,rawDt)=>{
  const dt=Math.min(rawDt,.033);time.current+=dt;const t=time.current;
  const ptr=pointer.current;
  let havePtr=false;
  if(ptr.active){
   tmp.ndc.set(ptr.x,ptr.y);tmp.ray.setFromCamera(tmp.ndc,camera);
   if(tmp.ray.ray.intersectPlane(tmp.plane,tmp.hit))havePtr=true;
  }
  /* same fish physics as the hero: dart away, soft spring home */
  const mainOff=tmp.mo.set(0,0,0); /* No per-frame allocation. */
  SATS.forEach((sat,idx)=>{
   const f=fish.current[sat.key]??(fish.current[sat.key]={off:new THREE.Vector3(),vel:new THREE.Vector3()});
   const steps=Math.min(7,Math.max(1,Math.round(dt/.016)));
   const sdt=dt/steps;
   for(let step=0;step<steps;step++){
   /* satellite bases orbit with the group: work in world space, convert back */
   tmp.wb.copy(sat.base).applyAxisAngle(YAXIS,g.current.rotation.y);
   if(havePtr){
    tmp.dir.copy(tmp.wb).add(f.off).sub(tmp.hit);
    const d=tmp.dir.length();
    if(d<sat.sense){
     tmp.dir.normalize();tmp.dir.z+=.35;tmp.dir.normalize();
     tmp.tan.set(-tmp.dir.y,tmp.dir.x,0).multiplyScalar(idx%2?1:-1);
     const near=Math.pow(1-d/sat.sense,1.5);
     const power=sat.key==='ring'?26:52;
     f.vel.addScaledVector(tmp.dir,near*power*sdt);
     f.vel.addScaledVector(tmp.tan,near*14*sdt);
     if(ptr.burst&&step===0){
      const kick=(sat.key==='ring'?1.6:3.4)+4*(1-d/sat.sense);
      f.vel.addScaledVector(tmp.dir,kick);
      f.vel.addScaledVector(tmp.tan,kick*.3);
     }
    }
   }
   f.vel.addScaledVector(f.off,-12*sdt);
   f.vel.multiplyScalar(Math.exp(-3.8*sdt));
   if(f.vel.length()>6.5)f.vel.setLength(6.5);
   f.off.addScaledVector(f.vel,sdt);
   const cap=sat.key==='ring'?.85:1.5;
   if(f.off.length()>cap)f.off.setLength(cap);
   }
   if(sat.key==='ring')mainOff.copy(f.off);
   else{const el=satRefs.current[sat.key];if(el){tmp.lo.copy(f.off).applyAxisAngle(YAXIS,-g.current.rotation.y);el.position.copy(sat.base).add(tmp.lo);}}
  });
  pointer.current.burst=0;
  g.current.rotation.y+=dt*.55;
  g.current.position.y=Math.sin(t*1.1)*.14+mainOff.y;
  g.current.position.x=mainOff.x;
  g.current.position.z=mainOff.z;
  const squash=temp!==undefined?THREE.MathUtils.mapLinear(temp,-30,120,1,.82):1;
  g.current.scale.y=THREE.MathUtils.damp(g.current.scale.y,squash,5,dt);
  mat.current.color.lerp(target.current,1-Math.exp(-6*dt));
 });
 const setSat=(k:string)=>(el:THREE.Group|null)=>{satRefs.current[k]=el};
 return(<group ref={g}>
  <mesh><sphereGeometry args={[1.15,96,96]}/><meshPhysicalMaterial ref={mat} color={color} roughness={.06} clearcoat={1} clearcoatRoughness={.05} transparent opacity={.92} iridescence={.3} iridescenceIOR={1.3} specularIntensity={1.15} envMapIntensity={1.5}/></mesh>
  <mesh rotation={[1.2,0,.35]}><torusGeometry args={[1.62,.09,32,160]}/><meshPhysicalMaterial color="#f0c060" roughness={.14} metalness={.55} emissive="#8a5a10" emissiveIntensity={.22} clearcoat={1} clearcoatRoughness={.08} envMapIntensity={1.6}/></mesh>
  <group ref={setSat('violet')} position={[1.55,1.05,-.4]}><mesh><sphereGeometry args={[.3,64,64]}/><meshPhysicalMaterial color="#7b6cf0" roughness={.05} clearcoat={1} clearcoatRoughness={.05} iridescence={.35} envMapIntensity={1.5}/></mesh></group>
  <group ref={setSat('hex')} position={[-1.6,-.95,.2]}><mesh rotation={[.5,.6,0]}><cylinderGeometry args={[.42,.42,.3,6]}/><meshPhysicalMaterial color="#f2a7c3" roughness={.08} clearcoat={1} clearcoatRoughness={.06} transparent opacity={.94} envMapIntensity={1.45} flatShading/></mesh></group>
 </group>);
}
export default function MiniOrb({color,temp}:{color:string;temp?:number}){
 const [live,setLive]=useState(true); const host=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  let vis=!document.hidden,near=true;
  const apply=()=>setLive(vis&&near);
  const onVis=()=>{vis=!document.hidden;apply();};
  document.addEventListener('visibilitychange',onVis);
  const io=new IntersectionObserver(es=>{near=es[0].isIntersecting;apply();},{rootMargin:'120px'});
  if(host.current)io.observe(host.current);
  return()=>{document.removeEventListener('visibilitychange',onVis);io.disconnect();};
 },[]);
 const mobile=typeof window!=='undefined'&&matchMedia('(max-width:760px)').matches;
 return(<div ref={host} style={{position:'absolute',inset:0}}><Canvas frameloop={live?'always':'never'}
  dpr={mobile?[1,1.5]:[1,2]} camera={{position:[0,0,5.4],fov:44,near:.1,far:40}}
  gl={{antialias:true,alpha:true,powerPreference:'high-performance',stencil:false}}
  onCreated={({gl})=>{gl.toneMappingExposure=1.05;}}>
  <ambientLight intensity={.55}/><hemisphereLight args={['#ffffff','#9fd8c9',.75]}/>
  <directionalLight position={[5,7,6]} intensity={2.3} color="#fff4dd"/>
  <directionalLight position={[-6,-2,4]} intensity={1} color="#bfe6ff"/>
  <directionalLight position={[-3,5,-6]} intensity={.8} color="#ffffff"/>
  <Orb color={color} temp={temp}/>
 </Canvas></div>);
}
