import Link from 'next/link';
import { LogoMark } from './Nav';
export default function Footer(){
 return(<footer>
  <div className="foot-grid">
   <div><span className="logo"><LogoMark/>LUMARA</span>
    <p style={{color:'var(--ink2)',lineHeight:1.7,marginTop:'1rem',maxWidth:320}}>Innovative material for a sustainable future — glassy, feather-light and made to return to the loop.</p>
    <p style={{marginTop:'1rem'}}><span className="demo-tag">Concept demo · figures are illustrative</span></p></div>
   <div><h4>Explore</h4><Link href="/material">Material</Link><Link href="/technology">Technology</Link><Link href="/applications">Applications</Link></div>
   <div><h4>Company</h4><Link href="/sustainability">Sustainability</Link><Link href="/contact">Contact</Link><Link href="/">Home film</Link></div>
   <div><h4>Grades</h4><Link href="/material">Lumara Aero</Link><Link href="/material">Lumara Terra</Link><Link href="/material">Lumara Coral</Link><Link href="/material">Lumara Violet</Link></div>
  </div>
  <div className="foot-bottom"><span>© 2027 Lumara — a concept material brand demo.</span>
   <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">Crafted by SamaXon Digital Solutions
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/></svg></a></div>
 </footer>);
}
