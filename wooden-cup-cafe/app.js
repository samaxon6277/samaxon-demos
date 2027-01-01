document.querySelectorAll('[data-img]').forEach(i=>i.src=window.WOOD_IMGS[i.dataset.img]);
// Navbar hide/show + solid on scroll
const nav=document.querySelector('nav');let lastY=scrollY;
addEventListener('scroll',()=>{const y=scrollY;
 nav.classList.toggle('solid',y>40);
 if(y>lastY&&y>220&&!document.querySelector('.drawer.open'))nav.classList.add('hide');
 else nav.classList.remove('hide');lastY=y;},{passive:true});
// Drawer
const burger=document.querySelector('.burger'),drawer=document.querySelector('.drawer');
burger?.addEventListener('click',()=>{const o=drawer.classList.toggle('open');
 burger.classList.toggle('open',o);document.body.classList.toggle('lock',o);});
// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.14});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
// Animated counters
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
 const end=+e.target.dataset.count,t0=performance.now();
 const tick=t=>{const p=Math.min((t-t0)/1600,1);e.target.textContent=Math.round(end*(1-Math.pow(1-p,3))).toLocaleString('en-IN')+(e.target.dataset.suffix||'');
  if(p<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);}),{threshold:.5});
document.querySelectorAll('[data-count]').forEach(el=>cio.observe(el));
// Menu tabs
document.querySelectorAll('.tab').forEach(tab=>tab.addEventListener('click',()=>{
 document.querySelectorAll('.tab').forEach(t=>t.classList.remove('on'));tab.classList.add('on');
 document.querySelectorAll('.menu-pane').forEach(p=>p.style.display=p.id===tab.dataset.pane?'grid':'none');}));
// Lightbox (background locked)
const lb=document.querySelector('.lightbox');
document.querySelectorAll('.gitem').forEach(g=>g.addEventListener('click',()=>{
 lb.querySelector('img').src=g.querySelector('img').src;
 lb.classList.add('open');document.body.classList.add('lock');}));
const closeLb=()=>{lb?.classList.remove('open');document.body.classList.remove('lock');};
lb?.addEventListener('click',e=>{if(e.target===lb||e.target.classList.contains('lb-close'))closeLb();});
addEventListener('keydown',e=>{if(e.key==='Escape')closeLb();});
// Reserve form — custom confirmation, no browser alert
document.querySelector('#reserve')?.addEventListener('submit',e=>{e.preventDefault();
 const b=e.target.querySelector('button');b.textContent='TABLE RESERVED — SEE YOU SOON';b.style.filter='brightness(1.25)';});
// ---- Wooden sounds (Web Audio, starts after first user interaction) ----
let AC=null,muted=false;
const ac=()=>{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();
 if(AC.state==='suspended')AC.resume();return AC;};
function knock(vol=.5,pitch=180){if(muted)return;try{const c=ac(),t=c.currentTime;
 const o=c.createOscillator(),g=c.createGain();o.type='sine';
 o.frequency.setValueAtTime(pitch,t);o.frequency.exponentialRampToValueAtTime(pitch*.45,t+.09);
 g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+.13);
 o.connect(g).connect(c.destination);o.start(t);o.stop(t+.14);
 const n=c.createBufferSource(),buf=c.createBuffer(1,c.sampleRate*.05,c.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);
 n.buffer=buf;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=900;f.Q.value=1.2;
 const ng=c.createGain();ng.gain.value=vol*.7;n.connect(f).connect(ng).connect(c.destination);n.start(t);}catch(e){}}
function creak(open=true){if(muted)return;try{const c=ac(),t=c.currentTime,dur=.55;
 const o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();
 o.type='sawtooth';f.type='bandpass';f.Q.value=9;
 o.frequency.setValueAtTime(open?95:150,t);
 o.frequency.linearRampToValueAtTime(open?150:88,t+dur);
 f.frequency.setValueAtTime(open?420:640,t);
 f.frequency.linearRampToValueAtTime(open?660:400,t+dur);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.055,t+.12);
 g.gain.linearRampToValueAtTime(0,t+dur);
 o.connect(f).connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.05);}catch(e){}}
function slide(){if(muted)return;try{const c=ac(),t=c.currentTime;
 const n=c.createBufferSource(),buf=c.createBuffer(1,c.sampleRate*.3,c.sampleRate),d=buf.getChannelData(0);
 for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length);
 n.buffer=buf;const f=c.createBiquadFilter();f.type='lowpass';
 f.frequency.setValueAtTime(500,t);f.frequency.linearRampToValueAtTime(1400,t+.3);
 const g=c.createGain();g.gain.value=.05;n.connect(f).connect(g).connect(c.destination);n.start(t);}catch(e){}}
document.addEventListener('click',e=>{
 if(e.target.closest('.burger')){creak(document.querySelector('.drawer').classList.contains('open'));return;}
 if(e.target.closest('.tab')){knock(.35,240);setTimeout(()=>knock(.25,300),90);return;}
 if(e.target.closest('.gitem')){slide();return;}
 if(e.target.closest('.lb-close')){knock(.4,150);return;}
 if(e.target.closest('.btn,button,input,textarea')){knock(.5,180);return;}
 if(e.target.closest('a')){knock(.3,220);}
});
// Sound on/off wooden toggle
const st=document.createElement('button');st.className='wood';st.textContent='SOUND ON';
st.style.cssText='position:fixed;right:18px;bottom:18px;z-index:60;border:none;cursor:pointer;color:#ffe9c4;font-family:Manrope;font-weight:800;letter-spacing:1.5px;font-size:11px;padding:13px 18px;border-radius:10px';
st.onclick=()=>{muted=!muted;st.textContent=muted?'SOUND OFF':'SOUND ON';if(!muted)knock(.4,200);};
document.body.appendChild(st);
