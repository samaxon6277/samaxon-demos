'use client';
import { createContext, useContext, useMemo, useState } from 'react';
export const COLORS=[
 {id:'teal',name:'Deep Teal',hex:'#0b6e6b',dark:'#074f52',sw:'#0e7c78'},
 {id:'glacier',name:'Glacier Mist',hex:'#7fc8c4',dark:'#4d969e',sw:'#9fd8d2'},
 {id:'coral',name:'Coral Dusk',hex:'#d96a57',dark:'#a84a3c',sw:'#e07a63'},
 {id:'graphite',name:'Graphite',hex:'#333c42',dark:'#1d2429',sw:'#454f57'},
];
export type BagItem={color:string;qty:number};
type Ctx={color:string;setColor:(c:string)=>void;temp:number;setTemp:(t:number)=>void;bag:BagItem[];bagOpen:boolean;setBagOpen:(b:boolean)=>void;add:(color:string,qty:number)=>void;setQty:(color:string,qty:number)=>void;remove:(color:string)=>void;clear:()=>void;count:number};
const C=createContext<Ctx>(null!);
export const useStore=()=>useContext(C);
export function Store({children}:{children:React.ReactNode}){
 const [color,setColor]=useState('teal');const [temp,setTemp]=useState(19);
 const [bag,setBag]=useState<BagItem[]>([]);const [bagOpen,setBagOpen]=useState(false);
 const v=useMemo<Ctx>(()=>({color,setColor,temp,setTemp,bag,bagOpen,setBagOpen,
  count:bag.reduce((a,b)=>a+b.qty,0),
  add:(c,q)=>setBag(b=>{const f=b.find(i=>i.color===c);return f?b.map(i=>i.color===c?{...i,qty:Math.min(9,i.qty+q)}:i):[...b,{color:c,qty:q}]}),
  setQty:(c,q)=>setBag(b=>q<1?b.filter(i=>i.color!==c):b.map(i=>i.color===c?{...i,qty:Math.min(9,q)}:i)),
  remove:c=>setBag(b=>b.filter(i=>i.color!==c)),clear:()=>setBag([])}),[color,temp,bag,bagOpen]);
 return <C.Provider value={v}>{children}</C.Provider>;
}
export const colorOf=(id:string)=>COLORS.find(c=>c.id===id)||COLORS[0];
