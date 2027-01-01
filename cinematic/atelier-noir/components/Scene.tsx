'use client';
import {Suspense,useEffect,useMemo,useRef,useState} from 'react';
import * as THREE from 'three';
import {Canvas,useFrame,useThree} from '@react-three/fiber';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import Garment from './Garment';
import type {GarmentId,PatternId} from '@/lib/data';

export type FilmRef={current:number};
const clamp01=(v:number)=>Math.min(1,Math.max(0,v));
const seg=(p:number,a:number,b:number)=>{const u=clamp01((p-a)/(b-a));return u*u*(3-2*u);};
const lerp=THREE.MathUtils.lerp;

function Env(){
 const {gl,scene}=useThree();
 useEffect(()=>{
  const pm=new THREE.PMREMGenerator(gl);
  const env=pm.fromScene(new RoomEnvironment(),0.04).texture;
  scene.environment=env; scene.environmentIntensity=0.35;
  return ()=>{scene.environment=null;env.dispose();pm.dispose();};
 },[gl,scene]);
 return null;
}
function Particles({count}:{count:number}){
 const ref=useRef<THREE.Points>(null!);
 const geo=useMemo(()=>{
  const pos=new Float32Array(count*3);
  for(let i=0;i<count;i++){pos[i*3]=(Math.random()-0.5)*9;pos[i*3+1]=(Math.random()-0.5)*6+0.4;pos[i*3+2]=(Math.random()-0.5)*5-0.5;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));return g;
 },[count]);
 useFrame((st)=>{ref.current.rotation.y=st.clock.elapsedTime*0.02;ref.current.position.y=Math.sin(st.clock.elapsedTime*0.3)*0.12;});
 return <points ref={ref} geometry={geo}>
  <pointsMaterial color="#d9b98a" size={0.022} transparent opacity={0.75} sizeAttenuation depthWrite={false}/>
 </points>;
}
function Stage({film,spin,tilt,zoom,type,color,pattern,accessories,mobile}:
 {film?:FilmRef;spin?:React.RefObject<number>;tilt?:React.RefObject<number>;zoom?:React.RefObject<number>;
  type:GarmentId;color:string;pattern:PatternId;accessories:string[];mobile:boolean}){
 const rig=useRef<THREE.Group>(null!);
 const key=useRef<THREE.PointLight>(null!);
 const rim=useRef<THREE.PointLight>(null!);
 const glow=useRef<THREE.Mesh>(null!);
 const filmSpin=useRef(0);
 useFrame((st,dt)=>{
  const t=st.clock.elapsedTime, cam=st.camera;
  if(film){
   const p=film.current;
   const dolly=seg(p,0,0.22), orbit=seg(p,0.2,0.55), settle=seg(p,0.55,0.8);
   const ang=orbit*Math.PI*2;
   const dist=lerp(9.5,6.3,dolly)+settle*0.8;
   const cx=Math.sin(ang*0.35)*1.6*(1-settle), cy=lerp(0.9,0.25,dolly)+Math.sin(orbit*Math.PI)*0.5;
   cam.position.lerp(new THREE.Vector3(cx,cy,dist),1-Math.pow(0.0018,dt));
   cam.lookAt(0,0.15,0);
   filmSpin.current=-ang+Math.sin(t*0.4)*0.03;
   const la=p*Math.PI*3.2;
   key.current.position.set(Math.cos(la)*4.2,2.4+Math.sin(p*Math.PI*2)*1.2,Math.sin(la)*3.4+1.6);
   key.current.intensity=lerp(10,42,dolly);
   rim.current.intensity=lerp(6,42,dolly);
   const shift=mobile?0:lerp(0.85,0,seg(p,0.08,0.3))+seg(p,0.62,0.8)*-1.3;
   rig.current.position.x=lerp(rig.current.position.x,shift,1-Math.pow(0.002,dt));
   const sc=lerp(0.9,mobile?0.74:0.88,dolly);
   rig.current.scale.setScalar(sc);
  }else{
   const z=zoom?zoom.current:5.6;
   cam.position.lerp(new THREE.Vector3(0,0.35,z),1-Math.pow(0.0018,dt));
   cam.lookAt(0,0.12,0);
   const la=t*0.35;
   key.current.position.set(Math.cos(la)*4,2.6,Math.sin(la)*3+2);
   key.current.intensity=40; rim.current.intensity=28;
   rig.current.scale.setScalar(mobile?0.82:0.98);
  }
  (glow.current.material as THREE.MeshBasicMaterial).opacity=0.16+Math.sin(t*1.1)*0.035;
 });
 return <group>
  <ambientLight intensity={0.32} color="#cdbcf5"/>
  <directionalLight position={[3,5,4]} intensity={1.5} color="#fff2dd"/>
  <pointLight ref={key} color="#e9c886" distance={16} decay={1.6}/>
  <pointLight ref={rim} position={[-4,2.2,-3]} color="#8b5cf6" distance={15} decay={1.6}/>
  <spotLight position={[0,6,2]} angle={0.5} penumbra={0.9} intensity={55} color="#f5e6c8"/>
  <mesh ref={glow} position={[0,0.2,-2.4]}>
   <circleGeometry args={[2.6,48]}/>
   <meshBasicMaterial color="#5b21b6" transparent opacity={0.18} depthWrite={false}/>
  </mesh>
  <group ref={rig}>
   <Garment type={type} color={color} pattern={pattern} accessories={accessories}
     spinRef={film?filmSpin:spin} tiltRef={tilt}/>
   {/* pedestal */}
   <mesh position={[0,-1.62,0]} rotation={[-Math.PI/2,0,0]}>
    <circleGeometry args={[1.02,56]}/>
    <meshStandardMaterial color="#17102a" metalness={0.85} roughness={0.32}/>
   </mesh>
   <mesh position={[0,-1.6,0]} rotation={[Math.PI/2,0,0]}>
    <torusGeometry args={[1.02,0.016,10,90]}/>
    <meshStandardMaterial color="#d4af6a" metalness={0.95} roughness={0.25}/>
   </mesh>
   <mesh position={[0,-1.85,0]}>
    <cylinderGeometry args={[0.035,0.035,0.45,16]}/>
    <meshStandardMaterial color="#8a6d3b" metalness={0.9} roughness={0.3}/>
   </mesh>
  </group>
  <Particles count={mobile?260:650}/>
 </group>;
}
export default function Scene(props:{film?:FilmRef;spin?:React.RefObject<number>;tilt?:React.RefObject<number>;
 zoom?:React.RefObject<number>;type:GarmentId;color:string;pattern:PatternId;accessories:string[]}){
 const [mobile,setMobile]=useState(false); const [visible,setVisible]=useState(true); const wrapRef=useRef<HTMLDivElement>(null);
 useEffect(()=>{const el=wrapRef.current;if(!el)return;const io=new IntersectionObserver(([e])=>setVisible(e.isIntersecting),{rootMargin:'120px'});io.observe(el);return()=>io.disconnect();},[]);
 useEffect(()=>{const f=()=>setMobile(window.innerWidth<760);f();window.addEventListener('resize',f);return()=>window.removeEventListener('resize',f);},[]);
 return <div ref={wrapRef} style={{position:'absolute',inset:0}}><Canvas frameloop={visible?'always':'never'} dpr={mobile?[1,1.6]:[1,1.75]} gl={{antialias:true,alpha:true,powerPreference:'high-performance'}}
   camera={{position:[0,0.9,9.5],fov:42,near:0.1,far:40}} style={{background:'transparent'}}>
  <Suspense fallback={null}><Env/><Stage {...props} mobile={mobile}/></Suspense>
 </Canvas></div>;
}
