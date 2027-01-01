'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import Film from '@/components/Film';
import MaterialLab from '@/components/MaterialLab';

const LAYERS=[
 {name:'Glassy Skin',sub:'Scratch-resistant, light-diffusing finish',bg:'linear-gradient(120deg,#7fd4e8,#bfe9f7)',y:-168},
 {name:'Mineral Heart',sub:'Terra composite for stiffness and warmth',bg:'linear-gradient(120deg,#e9b44c,#f2c979)',y:-56},
 {name:'Ribbon Core',sub:'Coral flex layer that absorbs impact',bg:'linear-gradient(120deg,#f2604c,#f58a76)',y:56},
 {name:'Living Base',sub:'Bio-feedstock foundation, fully compostable',bg:'linear-gradient(120deg,#2e9e6b,#57c98b)',y:168},
];
const TILT=[
 {tag:'Architecture',t:'Breathing Facades',x:'Panels that shade, glow and let buildings inhale.',bg:'linear-gradient(150deg,#0e7c86,#57c98b)'},
 {tag:'Packaging',t:'Cloud-Cushion Boxes',x:'Aero foam that protects glass, then composts quietly.',bg:'linear-gradient(150deg,#3aa7c9,#7b6cf0)'},
 {tag:'Mobility',t:'Feather EV Interiors',x:'Lighter cabins, longer range, softer touch.',bg:'linear-gradient(150deg,#7b6cf0,#f2604c)'},
 {tag:'Everyday',t:'Homeware That Lasts',x:'Trays, lamps and stools made to be re-melted, not binned.',bg:'linear-gradient(150deg,#e9b44c,#f2604c)'},
];
function TiltCard({c}:{c:typeof TILT[number]}){
 const ref=useRef<HTMLAnchorElement>(null);
 const move=(e:React.MouseEvent)=>{const el=ref.current!;const r=el.getBoundingClientRect();
  const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  el.style.transform=`rotateX(${(0.5-y)*14}deg) rotateY(${(x-0.5)*16}deg) translateY(-6px)`;
  el.style.setProperty('--mx',`${x*100}%`);el.style.setProperty('--my',`${y*100}%`);};
 return(<Link ref={ref} href="/applications" className="tilt" style={{background:c.bg}}
  onMouseMove={move} onMouseLeave={()=>{if(ref.current)ref.current.style.transform=''}}>
  <span className="tag chip">{c.tag}</span><h3>{c.t}</h3><p>{c.x}</p></Link>);
}
export default function Home(){
 const [explode,setExplode]=useState(55);
 return(<>
  <Film/>
  <section className="section">
   <span className="eyebrow reveal">Material Grades · Exploded View</span>
   <h2 className="reveal">Pull the material apart, layer by layer</h2>
   <p className="lead reveal">Drag the slider and watch Lumara separate into its four working layers — the same stack the shapes formed in the film above.</p>
   <div className="layers-wrap">
    <div className="layer-stage reveal" aria-hidden="true">
     {LAYERS.map((l,i)=>(<div key={l.name} className="layer" style={{background:l.bg,top:'50%',marginTop:-75,zIndex:4-i,
       transform:`rotateX(52deg) rotateZ(-24deg) translateY(${l.y*(explode/100)}px) translateZ(${(3-i)*14*(explode/100)}px)`}}>
       <span>{l.name}<small>{l.sub}</small></span></div>))}
    </div>
    <div className="reveal">
     <h3 style={{fontSize:'1.6rem',marginBottom:'.8rem'}}>One surface, four jobs</h3>
     <p className="lead">The glassy skin handles light and scratches. The mineral heart carries load. The ribbon core bends instead of breaking. And the living base returns to the soil when the product's story ends.</p>
     <div className="slider-row">
      <label><span>Explode the layers</span><span>{explode}%</span></label>
      <input type="range" min={0} max={100} value={explode} aria-label="Explode layers"
       style={{'--fill':`${explode}%`} as React.CSSProperties} onChange={e=>setExplode(+e.target.value)}/>
     </div>
     <div className="hero-cta"><Link className="btn" href="/material">Meet the four grades</Link></div>
    </div>
   </div>
  </section>
  <MaterialLab/>
  <section className="section" style={{paddingTop:0}}>
   <span className="eyebrow reveal">Applications</span>
   <h2 className="reveal">Where Lumara goes to work</h2>
   <p className="lead reveal">Hover to tilt — every card is a doorway into a real use-case story.</p>
   <div className="tilt-grid reveal">{TILT.map(c=><TiltCard key={c.t} c={c}/>)}</div>
  </section>
  <div className="cta-band reveal">
   <span className="eyebrow" style={{color:'#c9f5e3'}}>Start With a Sample</span>
   <h2>Hold the future in your hand — it weighs almost nothing.</h2>
   <p>Tell us what you are building and we will match a grade, a colour and a finish to it. Concept demo — figures shown are illustrative.</p>
   <Link className="btn" href="/contact">Request a sample kit</Link>
  </div>
 </>);
}
