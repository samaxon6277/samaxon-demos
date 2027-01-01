'use client';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

type KF = { p: [number,number,number]; s: number }[];
const KEYS: Record<string, KF> = {
 ring:   [{p:[2.9,1.7,-.6],s:1},{p:[-3.4,1.2,1.2],s:.9},{p:[-2.7,.4,-1.4],s:.85},{p:[0,2.15,0],s:.8},{p:[3.1,1.5,-.8],s:.95}],
 spiral: [{p:[4.0,-.7,-1.2],s:1},{p:[3.6,1.6,1],s:.9},{p:[2.8,-.5,-1.6],s:.9},{p:[0,.72,0],s:.85},{p:[-3.6,-.9,-1],s:.95}],
 sphere: [{p:[1.9,.1,.4],s:1},{p:[.4,-1.9,1.6],s:1.1},{p:[0,-.55,0],s:1.72},{p:[0,-.72,0],s:1.15},{p:[0,.1,-.4],s:1.5}],
 hex:    [{p:[-5.6,3.15,-2.0],s:.85},{p:[-1.6,-2.2,1.4],s:.95},{p:[2.6,1.8,-1.8],s:.9},{p:[0,-2.05,0],s:.9},{p:[-3.2,1.9,-1.2],s:.95}],
 orb:    [{p:[3.6,2.6,-.2],s:1},{p:[4,-.4,1.8],s:1.15},{p:[-2.9,-1.7,-1.2],s:1},{p:[1.9,1.35,.6],s:.9},{p:[2.2,2.7,0],s:1}],
 ribbon: [{p:[.1,-2.9,-.8],s:1},{p:[1.8,2.4,1.5],s:.9},{p:[-3.1,2,-1.8],s:.85},{p:[-1.9,-1.3,.6],s:.9},{p:[3.4,-2,-.6],s:.95}],
 bead:   [{p:[-2.6,3.35,-1.0],s:1},{p:[-4.2,.6,1.6],s:1.1},{p:[3.2,-2,-1.4],s:1},{p:[-1.8,1.5,.4],s:.85},{p:[-2.4,-2.6,0],s:1}],
};
/* approximate visual radius of each shape, for the fish-flee sense zone */
const RADIUS: Record<string, number> = { ring:.98, spiral:1.05, sphere:1.18, hex:.78, orb:.5, ribbon:.95, bead:.38 };
const STOPS=[0,.25,.5,.75,1];
const smooth=(t:number)=>t*t*(3-2*t);
function sample(kf:KF,p:number){
 let i=0; while(i<STOPS.length-2 && p>STOPS[i+1]) i++;
 const t=smooth(THREE.MathUtils.clamp((p-STOPS[i])/(STOPS[i+1]-STOPS[i]),0,1));
 const a=kf[i],b=kf[i+1];
 return { x:THREE.MathUtils.lerp(a.p[0],b.p[0],t), y:THREE.MathUtils.lerp(a.p[1],b.p[1],t), z:THREE.MathUtils.lerp(a.p[2],b.p[2],t), s:THREE.MathUtils.lerp(a.s,b.s,t) };
}
function helixGeo(){
 const pts:THREE.Vector3[]=[];
 for(let i=0;i<=180;i++){const t=i/180,a=t*Math.PI*7,r=.52*(1-t*.55);pts.push(new THREE.Vector3(Math.cos(a)*r,(t-.5)*2.1,Math.sin(a)*r));}
 return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),340,.085,20,false);
}
function ribbonGeo(){
 const pts:THREE.Vector3[]=[];
 for(let i=0;i<=160;i++){const t=i/160,a=t*Math.PI*2;pts.push(new THREE.Vector3(Math.cos(a)*.85,Math.sin(a*2)*.34,Math.sin(a)*.5));}
 return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),300,.11,18,true);
}
/* crisp studio reflections so glass/metal edges read sharp, not blurry */
function useStudioEnv(){
 const {gl,scene}=useThree();
 useEffect(()=>{
  const pmrem=new THREE.PMREMGenerator(gl);
  const env=pmrem.fromScene(new RoomEnvironment(),.04);
  scene.environment=env.texture;
  (scene as THREE.Scene & {environmentIntensity?:number}).environmentIntensity=.8;
  return()=>{scene.environment=null;env.texture.dispose();pmrem.dispose();};
 },[gl,scene]);
}
type Fish={off:THREE.Vector3;vel:THREE.Vector3;spin:number};
function Rig({progress,mobile}:{progress:React.RefObject<number>;mobile:boolean}){
 useStudioEnv();
 const group=useRef<THREE.Group>(null!);
 const refs=useRef<Record<string,THREE.Group|null>>({});
 const cur=useRef(0); const mouse=useRef({x:0,y:0}); const time=useRef(0);
 const {camera}=useThree();
 const helix=useMemo(helixGeo,[]); const ribbon=useMemo(ribbonGeo,[]);
 /* pointer in NDC, tracked on the window so shapes react even over text/cards */
 const pointer=useRef({x:0,y:0,active:false,burst:0});
 const fish=useRef<Record<string,Fish>>({});
 const tmp=useMemo(()=>({ray:new THREE.Raycaster(),plane:new THREE.Plane(new THREE.Vector3(0,0,1),0),
  hit:new THREE.Vector3(),base:new THREE.Vector3(),dir:new THREE.Vector3(),tan:new THREE.Vector3(),ndc:new THREE.Vector2()}),[]);
 useEffect(()=>{
  const set=(e:PointerEvent)=>{
   pointer.current.x=(e.clientX/innerWidth)*2-1;
   pointer.current.y=-(e.clientY/innerHeight)*2+1;
   pointer.current.active=scrollY<innerHeight*4.9;
  };
  const move=(e:PointerEvent)=>set(e);
  const down=(e:PointerEvent)=>{set(e);pointer.current.burst=1;};
  const leave=()=>{pointer.current.active=false;};
  addEventListener('pointermove',move,{passive:true});
  addEventListener('pointerdown',down,{passive:true});
  document.documentElement.addEventListener('pointerleave',leave);
  return()=>{removeEventListener('pointermove',move);removeEventListener('pointerdown',down);
   document.documentElement.removeEventListener('pointerleave',leave);};
 },[]);
 const glass=(color:string,op:number)=>({color,roughness:.06,metalness:0,transparent:true,opacity:mobile?Math.min(1,op+.3):op,
  clearcoat:1,clearcoatRoughness:.06,transmission:mobile?0:.52,thickness:1.6,ior:1.45,
  attenuationDistance:2.4,attenuationColor:new THREE.Color(color),
  iridescence:.32,iridescenceIOR:1.3,specularIntensity:1.15,envMapIntensity:1.45});
 useFrame((state,rawDt)=>{
  const dt=Math.min(rawDt,.033);
  /* Own accumulated time: no clock jump when returning from a hidden tab. */
  time.current+=dt;
  const target=progress.current??0;
  cur.current=THREE.MathUtils.damp(cur.current,target,4.2,dt);
  const p=cur.current,t=time.current;
  const ptr=pointer.current;
  mouse.current.x=THREE.MathUtils.damp(mouse.current.x,ptr.active?ptr.x:0,3,dt);
  mouse.current.y=THREE.MathUtils.damp(mouse.current.y,ptr.active?ptr.y:0,3,dt);
  /* pointer point on the z=0 plane, in the group's local space */
  let havePtr=false;
  if(ptr.active){
   tmp.ndc.set(ptr.x,ptr.y);tmp.ray.setFromCamera(tmp.ndc,camera);
   if(tmp.ray.ray.intersectPlane(tmp.plane,tmp.hit)){group.current.worldToLocal(tmp.hit);havePtr=true;}
  }
  const spread=mobile?.55:1;
  Object.keys(KEYS).forEach((k,idx)=>{
   const g=refs.current[k]; if(!g) return;
   const s=sample(KEYS[k],p);
   tmp.base.set(s.x*spread, s.y*(mobile?.8:1)+Math.sin(t*.9+idx*1.7)*.14, s.z);
   if(mobile){tmp.base.x=THREE.MathUtils.clamp(tmp.base.x,-2.6,2.6);
    /* In portrait the hex and bead used to sit over the copy — push them
       towards the edges during the hero phase; the offset melts away on scroll. */
    const heroK=1-THREE.MathUtils.smoothstep(p,0,.25);
    if(k==='hex'){tmp.base.x-=1.9*heroK;tmp.base.y+=.9*heroK;}
    if(k==='bead'){tmp.base.x+=2.4*heroK;tmp.base.y+=.7*heroK;}}
   const f=fish.current[k]??(fish.current[k]={off:new THREE.Vector3(),vel:new THREE.Vector3(),spin:0});
   /* fish physics: dart away from a near pointer (with a sideways swirl,
      like a fish flicking its tail), then a soft spring brings it home.
      Sub-stepped so the dart stays lively even if a frame runs long. */
   const steps=Math.min(7,Math.max(1,Math.round(dt/.016)));
   const sdt=dt/steps;
   for(let step=0;step<steps;step++){
   if(havePtr){
    tmp.dir.copy(tmp.base).add(f.off).sub(tmp.hit);
    const sense=RADIUS[k]*s.s+(mobile?1.25:1.65);
    const d=tmp.dir.length();
    if(d<sense){
     tmp.dir.normalize();tmp.dir.z+=.38;tmp.dir.normalize();
     tmp.tan.set(-tmp.dir.y,tmp.dir.x,0).multiplyScalar(idx%2?1:-1);
     const near=Math.pow(1-d/sense,1.5);
     f.vel.addScaledVector(tmp.dir,near*46*sdt);
     f.vel.addScaledVector(tmp.tan,near*13*sdt);
     if(ptr.burst&&step===0){
      const kick=2.4+5.2*(1-d/sense);
      f.vel.addScaledVector(tmp.dir,kick);
      f.vel.addScaledVector(tmp.tan,kick*.32);
     }
    } else if(ptr.burst&&step===0&&d<sense*1.9){
     tmp.dir.normalize();tmp.dir.z+=.3;tmp.dir.normalize();
     f.vel.addScaledVector(tmp.dir,2.6*(1-d/(sense*1.9)));
    }
   }
   /* Soft spring home plus gentle damping = a gentle return, no jerk. */
   f.vel.addScaledVector(f.off,-11*sdt);
   f.vel.multiplyScalar(Math.exp(-3.6*sdt));
   if(f.vel.length()>7.5)f.vel.setLength(7.5);
   f.off.addScaledVector(f.vel,sdt);
   if(f.off.length()>2.15)f.off.setLength(2.15);
   }
   const speed=f.vel.length();
   f.spin=THREE.MathUtils.damp(f.spin,Math.min(speed*.55,2.4),2.2,dt);
   g.position.copy(tmp.base).add(f.off);
   const pulse=1+Math.min(.13,speed*.026);
   g.scale.setScalar(s.s*(mobile?.78:1)*pulse);
   g.rotation.y=t*(.22+idx*.045)+p*5.2+f.spin*1.6;
   g.rotation.x=Math.sin(t*.5+idx)*.22+p*2.1+f.off.y*.14;
   g.rotation.z=f.off.x*-.1;
  });
  pointer.current.burst=0;
  group.current.rotation.y=mouse.current.x*.1+Math.sin(p*Math.PI)*.22;
  group.current.rotation.x=-mouse.current.y*.06;
  /* Mobile hero: copy above, shapes below — no overlap with the text.
     As soon as scrolling begins, the shapes ease gently into the centre. */
  const lift=mobile?-1.55*(1-THREE.MathUtils.smoothstep(p,0,.25)):0;
  group.current.position.y=THREE.MathUtils.damp(group.current.position.y,lift,4,dt);
  group.current.position.x=THREE.MathUtils.damp(group.current.position.x,mobile?.5*(1-THREE.MathUtils.smoothstep(p,0,.25)):0,4,dt);
  camera.position.z=THREE.MathUtils.damp(camera.position.z, (mobile?12.6:9.2)-Math.sin(Math.min(p*1.15,1)*Math.PI)*2.4, 3, dt);
  camera.position.y=THREE.MathUtils.damp(camera.position.y, mouse.current.y*.45+Math.sin(p*Math.PI*2)*.35, 3, dt);
  camera.lookAt(0,0,0);
 });
 const set=(k:string)=>(el:THREE.Group|null)=>{refs.current[k]=el};
 return(<group ref={group}>
  <group ref={set('ring')}><mesh rotation={[.5,.3,0]}><torusGeometry args={[.78,.21,44,128]}/><meshPhysicalMaterial color="#f0c060" roughness={.14} metalness={.55} emissive="#8a5a10" emissiveIntensity={.22} clearcoat={1} clearcoatRoughness={.08} envMapIntensity={1.6}/></mesh></group>
  <group ref={set('spiral')}><mesh geometry={helix}><meshPhysicalMaterial {...glass('#12a5a0',.82)}/></mesh>
   <mesh position={[0,1.18,0]}><sphereGeometry args={[.2,48,48]}/><meshPhysicalMaterial color="#57c98b" roughness={.08} clearcoat={1} clearcoatRoughness={.06} envMapIntensity={1.4}/></mesh></group>
  <group ref={set('sphere')}><mesh><sphereGeometry args={[.82,96,96]}/><meshPhysicalMaterial {...glass('#a8dff2',.5)}/></mesh>
   <mesh scale={.62}><sphereGeometry args={[.82,72,72]}/><meshPhysicalMaterial color="#57c98b" roughness={.14} transparent opacity={.55} clearcoat={1} clearcoatRoughness={.08} envMapIntensity={1.3}/></mesh>
   <mesh rotation={[1.15,0,.4]}><torusGeometry args={[1.12,.045,24,160]}/><meshPhysicalMaterial color="#ffffff" roughness={.05} transparent opacity={.9} clearcoat={1} envMapIntensity={1.6}/></mesh></group>
  <group ref={set('hex')}><mesh rotation={[.4,.6,0]}><cylinderGeometry args={[.72,.72,.5,6]}/><meshPhysicalMaterial {...glass('#f2a7c3',.72)} flatShading/></mesh></group>
  <group ref={set('orb')}><mesh><sphereGeometry args={[.46,72,72]}/><meshPhysicalMaterial color="#7b6cf0" roughness={.05} clearcoat={1} clearcoatRoughness={.05} transparent opacity={.94} iridescence={.35} envMapIntensity={1.5}/></mesh></group>
  <group ref={set('ribbon')}><mesh geometry={ribbon}><meshPhysicalMaterial color="#f2604c" roughness={.1} clearcoat={1} clearcoatRoughness={.06} envMapIntensity={1.45}/></mesh></group>
  <group ref={set('bead')}><mesh><sphereGeometry args={[.34,64,64]}/><meshPhysicalMaterial {...glass('#ffe3a3',.8)}/></mesh></group>
 </group>);
}
export default function ShapesScene({progress,mobile}:{progress:React.RefObject<number>;mobile:boolean}){
 /* Rendering stops completely while the tab is hidden or the hero is off screen. */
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
 return(<div ref={host} style={{position:'absolute',inset:0}}><Canvas frameloop={live?'always':'never'}
  dpr={mobile?[1,1.5]:[1,2]} camera={{position:[0,0,9.2],fov:46,near:.1,far:60}}
  gl={{antialias:true,alpha:true,powerPreference:'high-performance',stencil:false}}
  onCreated={({gl})=>{gl.toneMappingExposure=1.05;gl.transmissionResolutionScale=mobile?0.45:0.65;}}>
  <ambientLight intensity={.55}/><hemisphereLight args={['#ffffff','#9fd8c9',.75]}/>
  <directionalLight position={[6,8,6]} intensity={2.2} color="#fff4dd"/>
  <directionalLight position={[-7,-3,4]} intensity={1} color="#bfe6ff"/>
  <directionalLight position={[-4,6,-6]} intensity={.8} color="#ffffff"/>
  <pointLight position={[0,3,5]} intensity={26} color="#ffffff"/>
  <Rig progress={progress} mobile={mobile}/>
 </Canvas></div>);
}
