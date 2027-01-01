import Link from 'next/link';
import {COLLECTIONS,inr} from '@/lib/data';
export default function Collections(){
 return <>
  <div className="page-hero"><p className="eyebrow">Collections</p>
   <h1>Six signatures, ready to recolour.</h1>
   <p>Every piece opens in the live 3D Studio — change its colour, pattern or accessories and make the signature your own. Demo prices labelled.</p></div>
  <section className="section" style={{paddingTop:'1.5rem'}}><div className="grid3">
   {COLLECTIONS.map(c=><article className="card" key={c.name}>
     <div className="card-visual" style={{background:c.grad}}><span>{c.name}</span></div>
     <div className="card-body"><p>{c.note}. Made to measure, hand-finished, fitting within 48 hours of order confirmation.*</p>
      <div className="card-meta"><strong>{inr(c.price)}*</strong>
       <Link className="card-link" href={`/studio?garment=${c.garment}&color=${c.color}&pattern=${c.pattern}`}>Open in 3D Studio →</Link></div>
     </div></article>)}
  </div><p className="muted" style={{marginTop:'1.4rem',fontSize:'.88rem'}}>* Demo prices and timelines for illustration only.</p></section>
 </>;
}
