'use client';
import {useMemo,useRef} from 'react';
import * as THREE from 'three';
import {useFrame} from '@react-three/fiber';
import type {GarmentId,PatternId} from '@/lib/data';

type Pt=[number,number,number]; // y, rx, rz
const PROFILES:Record<GarmentId,Pt[]>={
 gown:[[1.58,.34,.255],[1.32,.315,.235],[1.02,.285,.215],[.72,.35,.265],[.35,.47,.36],[0,.63,.48],[-.45,.82,.63],[-.9,.98,.75],[-1.28,1.08,.83]],
 dress:[[1.58,.34,.255],[1.3,.31,.23],[1.0,.285,.215],[.7,.37,.28],[.35,.55,.42],[0,.72,.55],[-.35,.84,.64],[-.62,.9,.69]],
 blazer:[[1.58,.4,.27],[1.35,.43,.285],[1.05,.39,.265],[.72,.375,.26],[.35,.41,.28],[0,.45,.3],[-.32,.47,.315],[-.52,.46,.31]],
};
function profileAt(pts:Pt[],t:number):Pt{
 const n=pts.length-1, f=t*n, i=Math.min(n-1,Math.floor(f)), u=f-i;
 const s=u*u*(3-2*u), a=pts[i], b=pts[i+1];
 return [a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s,a[2]+(b[2]-a[2])*s];
}
export function garmentGeometry(type:GarmentId,seg=110){
 const pts=PROFILES[type], rows=72, pos:number[]=[],uv:number[]=[],idx:number[]=[];
 for(let r=0;r<=rows;r++){
  const t=r/rows,[y0,rx,rz]=profileAt(pts,t);
  const skirt=type==='blazer'?0.25:THREE.MathUtils.smoothstep(t,0.32,1);
  for(let c=0;c<=seg;c++){
   const th=c/seg*Math.PI*2;
   const fold=1+Math.sin(th*9+t*5.2)*0.055*skirt+Math.sin(th*17-t*3)*0.022*skirt+Math.sin(th*5)*0.012;
   let x=Math.cos(th)*rx*fold, z=Math.sin(th)*rz*fold, y=y0;
   // sweetheart neckline dip at front (z+), only near top, not blazer
   if(type!=='blazer'){
     let d=Math.atan2(Math.sin(th-Math.PI/2),Math.cos(th-Math.PI/2));
     y-=0.14*Math.exp(-d*d*3.2)*Math.max(0,1-t*7);
     y+=Math.sin(th*7)*0.045*Math.pow(t,6); // hem wave
   } else {
     // blazer front opening: pull front centre slightly in at chest
     let d=Math.atan2(Math.sin(th-Math.PI/2),Math.cos(th-Math.PI/2));
     const open=Math.exp(-d*d*14)*THREE.MathUtils.smoothstep(t,0,0.25)*(1-THREE.MathUtils.smoothstep(t,0.55,0.8));
     z-=0.1*open;
   }
   pos.push(x,y,z); uv.push(c/seg*3,t*2.2);
  }
 }
 for(let r=0;r<rows;r++)for(let c=0;c<seg;c++){
  const a=r*(seg+1)+c,b=a+seg+1; idx.push(a,b,a+1,b,b+1,a+1);
 }
 const g=new THREE.BufferGeometry();
 g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
 g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
 g.setIndex(idx); g.computeVertexNormals();
 return g;
}
export function patternTexture(pattern:PatternId){
 const cv=document.createElement('canvas'); cv.width=cv.height=512;
 const x=cv.getContext('2d')!;
 x.fillStyle='#f4f1ec'; x.fillRect(0,0,512,512);
 // weave
 x.strokeStyle='rgba(0,0,0,0.05)'; x.lineWidth=1;
 for(let i=0;i<512;i+=3){x.beginPath();x.moveTo(i,0);x.lineTo(i,512);x.stroke();}
 const dark='rgba(20,10,30,0.20)', lite='rgba(255,255,255,0.4)', gold='rgba(212,175,106,0.42)';
 if(pattern==='dots'){x.fillStyle=lite;for(let r=0;r<8;r++)for(let c=0;c<8;c++){x.beginPath();x.arc(c*64+(r%2?32:0)+16,r*64+16,7,0,7);x.fill();}}
 if(pattern==='stripes'){for(let i=0;i<512;i+=42){x.fillStyle=dark;x.fillRect(i,0,7,512);x.fillStyle=gold;x.fillRect(i+10,0,2,512);}}
 if(pattern==='diamond'){x.strokeStyle=dark;x.lineWidth=4;for(let r=-1;r<9;r++)for(let c=-1;c<9;c++){x.beginPath();x.moveTo(c*64+32,r*64);x.lineTo(c*64+64,r*64+32);x.lineTo(c*64+32,r*64+64);x.lineTo(c*64,r*64+32);x.closePath();x.stroke();x.fillStyle=gold;x.beginPath();x.arc(c*64+32,r*64+32,4,0,7);x.fill();}}
 if(pattern==='floral'){for(let r=0;r<6;r++)for(let c=0;c<6;c++){const cx=c*86+(r%2?43:0),cy=r*86+20;x.fillStyle='rgba(20,10,30,0.28)';for(let p=0;p<6;p++){const a=p/6*Math.PI*2;x.beginPath();x.ellipse(cx+Math.cos(a)*15,cy+Math.sin(a)*15,13,7,a,0,7);x.fill();}x.fillStyle=gold;x.beginPath();x.arc(cx,cy,6,0,7);x.fill();}}
 if(pattern==='brocade'){x.strokeStyle=gold;x.lineWidth=5;for(let r=0;r<6;r++)for(let c=0;c<6;c++){const cx=c*86+(r%2?43:0),cy=r*86+24;x.beginPath();x.arc(cx,cy,26,Math.PI*0.15,Math.PI*1.35);x.stroke();x.beginPath();x.arc(cx,cy,15,Math.PI*1.1,Math.PI*2.2);x.stroke();x.fillStyle=dark;x.beginPath();x.arc(cx,cy,5,0,7);x.fill();}}
 const tex=new THREE.CanvasTexture(cv);
 tex.wrapS=tex.wrapT=THREE.RepeatWrapping; tex.anisotropy=4; tex.colorSpace=THREE.SRGBColorSpace;
 return tex;
}
function Sleeve({side,material}:{side:1|-1;material:THREE.Material}){
 const geo=useMemo(()=>{
  const curve=new THREE.CatmullRomCurve3([
   new THREE.Vector3(side*0.38,1.48,0),new THREE.Vector3(side*0.56,1.12,0.02),
   new THREE.Vector3(side*0.62,0.72,0.05),new THREE.Vector3(side*0.6,0.34,0.08)]);
  return new THREE.TubeGeometry(curve,32,0.135,20,false);
 },[side]);
 // taper illusion: scale lower via second cuff torus
 return <group>
  <mesh geometry={geo} material={material} castShadow/>
  <mesh position={[side*0.6,0.34,0.08]} rotation={[0.15,0,side*0.06]}>
   <torusGeometry args={[0.125,0.028,12,28]}/><meshStandardMaterial color="#d4af6a" metalness={0.9} roughness={0.28}/>
  </mesh>
  <mesh position={[side*0.42,1.5,0]} scale={[1,0.82,1]}>
   <sphereGeometry args={[0.19,24,18]}/><primitive object={material} attach="material"/>
  </mesh>
 </group>;
}
export default function Garment({type,color,pattern,accessories,spinRef,tiltRef,float=true}:
 {type:GarmentId;color:string;pattern:PatternId;accessories:string[];
  spinRef?:React.RefObject<number>;tiltRef?:React.RefObject<number>;float?:boolean}){
 const grp=useRef<THREE.Group>(null!);
 const geo=useMemo(()=>garmentGeometry(type),[type]);
 const tex=useMemo(()=>patternTexture(pattern),[pattern]);
 const mat=useMemo(()=>new THREE.MeshPhysicalMaterial({
   color:new THREE.Color(color),map:tex,roughness:0.58,metalness:0.05,
   sheen:1,sheenRoughness:0.45,sheenColor:new THREE.Color(color).lerp(new THREE.Color('#ffffff'),0.55),
   clearcoat:0.22,clearcoatRoughness:0.6,side:THREE.DoubleSide,envMapIntensity:0.7,
 }),[color,tex]);
 const gold=useMemo(()=>new THREE.MeshStandardMaterial({color:'#d4af6a',metalness:0.95,roughness:0.24}),[]);
 const pearl=useMemo(()=>new THREE.MeshPhysicalMaterial({color:'#fff6e8',roughness:0.18,clearcoat:1,iridescence:0.6}),[]);
 const pearls=useMemo(()=>Array.from({length:26},(_,i)=>{
   const th=(i/25-0.5)*2.1+Math.PI/2; // front arc
   const d=th-Math.PI/2;
   return [Math.cos(th)*0.345,1.58-0.14*Math.exp(-d*d*3.2)+0.015,Math.sin(th)*0.26] as const;
 }),[]);
 useFrame((st)=>{
  const t=st.clock.elapsedTime;
  if(float){grp.current.position.y=Math.sin(t*0.85)*0.055;grp.current.rotation.z=Math.sin(t*0.5)*0.012;}
  if(spinRef)grp.current.rotation.y=spinRef.current;
  if(tiltRef)grp.current.rotation.x=tiltRef.current;
 });
 const waistY=type==='blazer'?0.72:1.0, waistR=type==='blazer'?0.385:0.295;
 return <group ref={grp}>
  <mesh geometry={geo} material={mat} castShadow receiveShadow/>
  {type!=='blazer'&&<>
   {[-1,1].map(s=><mesh key={s} position={[s*0.2,1.68,0]} rotation={[0,0,s*0.1]} material={mat}>
     <cylinderGeometry args={[0.016,0.016,0.24,10]}/></mesh>)}
  </>}
  {type==='blazer'&&<>
   <Sleeve side={1} material={mat}/><Sleeve side={-1} material={mat}/>
   {[-1,1].map(s=><mesh key={s} position={[s*0.15,1.28,0.275]} rotation={[-0.12,s*0.5,s*0.42]} material={mat}>
     <boxGeometry args={[0.2,0.62,0.025]}/></mesh>)}
   {[0.62,0.34].map(y=><mesh key={y} position={[0,y,0.315]} material={gold}>
     <sphereGeometry args={[0.035,18,14]}/></mesh>)}
   <mesh position={[0.24,1.12,0.27]} rotation={[0,0.35,0.1]}>
     <boxGeometry args={[0.11,0.09,0.02]}/><meshStandardMaterial color="#efe6d8" roughness={0.6}/></mesh>
  </>}
  {accessories.includes('belt')&&<mesh position={[0,waistY,0]} rotation={[Math.PI/2,0,0]} scale={[1,0.78,1]} material={gold}>
    <torusGeometry args={[waistR+0.012,0.035,14,64]}/></mesh>}
  {accessories.includes('belt')&&<mesh position={[0,waistY,waistR*0.78+0.03]} material={gold}>
    <boxGeometry args={[0.13,0.1,0.035]}/></mesh>}
  {accessories.includes('brooch')&&<group position={[0.17,1.42,0.24]}>
    <mesh material={gold}><torusGeometry args={[0.07,0.016,12,32]}/></mesh>
    <mesh position={[0,0,0.02]}><octahedronGeometry args={[0.05]}/>
     <meshPhysicalMaterial color="#a78bfa" roughness={0.05} metalness={0.1} clearcoat={1}/></mesh>
    {Array.from({length:8},(_,i)=>{const a=i/8*Math.PI*2;return <mesh key={i} position={[Math.cos(a)*0.07,Math.sin(a)*0.07,0.012]} material={pearl}>
      <sphereGeometry args={[0.014,12,10]}/></mesh>;})}
  </group>}
  {accessories.includes('pearl')&&type!=='blazer'&&pearls.map((p,i)=>
    <mesh key={i} position={[p[0],p[1],p[2]]} material={pearl}><sphereGeometry args={[0.021,14,12]}/></mesh>)}
  {accessories.includes('pearl')&&type==='blazer'&&<mesh position={[0,1.52,0.16]} rotation={[1.15,0,0]} material={pearl}>
    <torusGeometry args={[0.17,0.022,10,40]}/></mesh>}
 </group>;
}
