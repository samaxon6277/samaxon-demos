'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { I, PageHero, Reveal, Select, Toast, useLock } from './ui';

export const COURSES = [
  { name: 'JEE Main + Advanced', cls: 'Class 11, 12 & Dropper', icon: I.sigma, color: 'linear-gradient(140deg,#6C60EB,#4F46E5)', desc: 'Physics, Chemistry, Maths — concept se advanced problem-solving tak. Roz DPP, hafte me 2 test aur har test ke baad doubt session.', batches: [['Subah Batch', '7:00 – 10:00 AM'], ['Shaam Batch', '4:00 – 7:30 PM'], ['Dropper Batch', '10:30 AM – 2:30 PM']], tags: ['Chhota batch (demo)', 'Roz DPP', 'Test series'] },
  { name: 'NEET-UG', cls: 'Class 11, 12 & Dropper', icon: I.flask, color: 'linear-gradient(140deg,#14B8A6,#0D9488)', desc: 'Biology par sabse zyada zor — NCERT line-by-line, diagram practice aur 180-sawaal wale full mock test bilkul exam pattern par.', batches: [['Subah Batch', '7:00 – 10:00 AM'], ['Shaam Batch', '4:00 – 7:30 PM'], ['Dropper Batch', '10:30 AM – 2:30 PM']], tags: ['NCERT focus', 'Full mocks', 'Diagram practice'] },
  { name: 'Boards — Class 10 & 12', cls: 'CBSE / State Board (Demo)', icon: I.book, color: 'linear-gradient(140deg,#FBBF24,#F59E0B)', desc: 'Board pattern ke hisaab se answer-writing practice, sample papers aur revision plan. Maths, Science, English, SST — sab ek jagah.', batches: [['Class 10', '3:30 – 6:30 PM'], ['Class 12 Science', '4:00 – 7:30 PM'], ['Class 12 Commerce', '5:00 – 7:00 PM']], tags: ['Answer writing', 'Sample papers', 'Revision plan'] },
  { name: 'Foundation — Class 8 to 10', cls: 'Olympiad + NTSE base (Demo)', icon: I.atom, color: 'linear-gradient(140deg,#4F46E5,#0D9488)', desc: 'Maths aur Science ki neev itni mazboot ki aage JEE/NEET aasan lage. Concept, curiosity aur roz ki practice — ratta bilkul nahi.', batches: [['Class 8–9', '4:00 – 6:00 PM'], ['Class 10 Foundation', '6:00 – 8:00 PM'], ['Weekend Batch', 'Sat–Sun 10 AM – 1 PM']], tags: ['Concept first', 'Olympiad base', 'Roz practice'] },
];

export function CoursesPage() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <PageHero crumb="Courses & Batches" title={<>Har manzil ka<br />apna raasta hai.</>} sub="JEE, NEET, Boards ya Foundation — har course me chhota batch, roz practice aur personal dhyaan. Neeche timings demo sample hain." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="seg" style={{ background: '#fff', border: '1px solid var(--line)', marginBottom: 34 }} role="tablist" aria-label="Course chuno">
            {COURSES.map((c, i) => (
              <button key={c.name} role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} style={tab === i ? {} : { color: 'var(--muted)' }} onClick={() => setTab(i)}>{c.name.split(' — ')[0]}</button>
            ))}
          </div>
          <Reveal key={tab}>
            <div className="card" style={{ padding: 'clamp(26px,4vw,46px)' }}>
              <div style={{ display: 'flex', gap: 22, flexWrap: 'wrap', alignItems: 'flex-start' }}>
                <div className="ic" style={{ background: COURSES[tab].color, width: 72, height: 72, borderRadius: 22, marginBottom: 0 }}>{COURSES[tab].icon}</div>
                <div style={{ flex: '1 1 340px' }}>
                  <h2 style={{ fontSize: 'clamp(28px,3.6vw,42px)' }}>{COURSES[tab].name}</h2>
                  <p style={{ color: 'var(--teal)', fontWeight: 800, margin: '6px 0 12px' }}>{COURSES[tab].cls}</p>
                  <p style={{ color: 'var(--muted)', lineHeight: 1.7, maxWidth: 640 }}>{COURSES[tab].desc}</p>
                  <div className="meta-row">{COURSES[tab].tags.map(t => <span key={t}>{t}</span>)}</div>
                </div>
              </div>
              <h3 style={{ fontSize: 22, margin: '34px 0 16px' }}>Batch timings <span className="demo-tag" style={{ marginLeft: 8 }}>Demo sample</span></h3>
              <div className="grid3">
                {COURSES[tab].batches.map(([b, t]) => (
                  <div key={b} style={{ background: 'var(--bg)', border: '1px solid var(--line)', borderRadius: 18, padding: '20px 22px' }}>
                    <b style={{ display: 'block', fontSize: 16.5 }}>{b}</b>
                    <span style={{ display: 'inline-flex', gap: 7, alignItems: 'center', color: 'var(--indigo)', fontWeight: 700, marginTop: 8 }}>{I.clock}{t}</span>
                    <span style={{ display: 'block', color: 'var(--muted)', fontSize: 13.5, marginTop: 6 }}>Somvaar – Shanivaar (demo)</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 32 }}>
                <Link href="/admission" className="btn btn-primary">Is course ka free demo lo {I.arrow}</Link>
                <Link href="/fees" className="btn btn-ghost">Fees dekho</Link>
              </div>
            </div>
          </Reveal>

          <div className="section-head" style={{ marginTop: 90 }}>
            <span className="eyebrow">Aarohan tareeka</span>
            <h2>Padhai jo seedhi-dar-seedhi upar le jaaye.</h2>
          </div>
          <div className="grid3">
            {[
              [I.target, 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'Roz ka target', 'Har class ke baad chhota sa DPP. Roz ki chhoti jeet hi badi manzil banati hai — backlog jama hi nahi hota.'],
              [I.users, 'linear-gradient(140deg,#14B8A6,#0D9488)', 'Chhota batch, bada dhyaan', 'Batch chhota rakha jata hai taaki teacher har student ko naam se jaane aur kamzori turant pakde. (Demo varnan)'],
              [I.trophy, 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'Test, phir sudhaar', 'Har test ke baad galtiyon ki list aur doubt session. Number se zyada zaroori hai ki galti dobara na ho.'],
            ].map(([icon, bg, t, d]: any, i) => (
              <Reveal key={t} delay={i * 110}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="ic" style={{ background: bg }}>{icon}</div>
                  <h3>{t}</h3><p>{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const FACULTY = [
  ['Demo Teacher A', 'Physics — JEE/NEET', 'Concept ko kahani bana kar samjhane ke liye mashhoor (demo varnan). Mechanics aur Electrodynamics khaas pasand.', 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'A'],
  ['Demo Teacher B', 'Chemistry — JEE/NEET', 'Organic ke reaction map aur Physical ke formula-shortcut — dono me mahir (demo varnan).', 'linear-gradient(140deg,#14B8A6,#0D9488)', 'B'],
  ['Demo Teacher C', 'Maths — JEE/Boards', 'Calculus ko seedhiyon ki tarah step-by-step chadhna sikhate hain (demo varnan).', 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'C'],
  ['Demo Teacher D', 'Biology — NEET', 'NCERT ki har line, har diagram — ratta nahi, samajh ke saath (demo varnan).', 'linear-gradient(140deg,#0D9488,#4F46E5)', 'D'],
  ['Demo Teacher E', 'Foundation — Maths/Science', 'Class 8–10 ke bachchon me curiosity jagana hi inka kaam hai (demo varnan).', 'linear-gradient(140deg,#F59E0B,#DB2777)', 'E'],
  ['Demo Teacher F', 'English & SST — Boards', 'Answer-writing aur presentation par khaas kaam karwate hain (demo varnan).', 'linear-gradient(140deg,#4F46E5,#14B8A6)', 'F'],
];
export function FacultyPage() {
  return (
    <>
      <PageHero crumb="Faculty" title={<>Teachers jo seedhi<br />pakad kar chadhate hain.</>} sub="Neeche ke saare naam aur varnan demo sample hain — asal faculty ki jaankari institute apni website par khud bharega." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="grid3">
            {FACULTY.map(([name, sub, desc, bg, init], i) => (
              <Reveal key={name} delay={(i % 3) * 110}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="avatar" style={{ background: bg }}>{init}</div>
                  <span className="demo-tag" style={{ marginBottom: 12 }}>Demo profile</span>
                  <h3 style={{ marginTop: 12 }}>{name}</h3>
                  <p style={{ color: 'var(--teal)', fontWeight: 800, fontSize: 14, marginBottom: 10 }}>{sub}</p>
                  <p>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="card" style={{ marginTop: 26, display: 'flex', gap: 22, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ fontSize: 26 }}>Teacher se milna hai?</h3>
                <p style={{ marginTop: 8 }}>Free demo class me khud padh kar dekho — pasand aaye tabhi admission.</p>
              </div>
              <Link href="/admission" className="btn btn-primary">Free Demo Book Karo {I.arrow}</Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const RESULTS = [
  ['Demo Student 1', 'NEET-UG (Sample)', 92], ['Demo Student 2', 'JEE Main (Sample)', 89],
  ['Demo Student 3', 'Class 12 Boards (Sample)', 95], ['Demo Student 4', 'Class 10 Boards (Sample)', 94],
  ['Demo Student 5', 'JEE Advanced (Sample)', 86], ['Demo Student 6', 'Foundation Olympiad (Sample)', 90],
];
export function ResultsPage() {
  return (
    <>
      <PageHero crumb="Results" title={<>Results — saaf shabdon me,<br />koi nakli daava nahi.</>} sub="Ye page demo sample hai. Yahan koi asal topper, rank ya selection ka daava nahi hai — asal results institute apne verified record ke saath hi dikhayega." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <Reveal>
            <div className="card" style={{ borderColor: '#FCD34D', background: '#FFFBEB', marginBottom: 28 }}>
              <span className="demo-tag">Zaroori jaankari</span>
              <h3 style={{ fontSize: 25, margin: '14px 0 10px' }}>Neeche ke cards sirf design sample hain.</h3>
              <p>Naam, exam aur score-bar sab kalpanik demo data hai. Kisi asal student ki photo, rank ya selection ka daava is demo website par nahi kiya gaya hai.</p>
            </div>
          </Reveal>
          <div className="grid3">
            {RESULTS.map(([name, exam, score]: any, i) => (
              <Reveal key={name} delay={(i % 3) * 110}>
                <div className="card" style={{ height: '100%' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div className="avatar" style={{ background: ['linear-gradient(140deg,#6C60EB,#4F46E5)', 'linear-gradient(140deg,#14B8A6,#0D9488)', 'linear-gradient(140deg,#FBBF24,#F59E0B)'][i % 3], width: 60, height: 60, borderRadius: 19, fontSize: 23, marginBottom: 14 }}>{name.slice(-1)}</div>
                    <span className="demo-tag">Demo sample</span>
                  </div>
                  <h3>{name}</h3>
                  <p style={{ color: 'var(--teal)', fontWeight: 800, fontSize: 14 }}>{exam}</p>
                  <div className="score-bar" style={{ ['--w' as any]: `${score}%` }}><i /></div>
                  <p style={{ fontSize: 13, marginTop: 9 }}>Sample score-bar — asal number nahi</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="section-head" style={{ marginTop: 90 }}>
            <span className="eyebrow">Number se aage</span>
            <h2>Asli result roz ki aadat hai.</h2>
            <p>Test ke baad galti-sudhaar, roz ka DPP aur parent ko progress report — ye system hi lambi race jeetata hai. (Demo varnan)</p>
          </div>
          <div className="grid3">
            {[
              [I.target, 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'Weekly test + analysis', 'Har hafte test, phir chapter-wise galtiyon ki report taaki kamzori chhupe nahi.'],
              [I.users, 'linear-gradient(140deg,#14B8A6,#0D9488)', 'Parent progress report', 'Mahine me ek baar parent ke saath baith kar progress aur plan par baat. (Demo)'],
              [I.book, 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'Revision system', 'Exam se pehle teen daur revision — notes, formula cards aur full mocks ke saath.'],
            ].map(([icon, bg, t, d]: any, i) => (
              <Reveal key={t} delay={i * 110}><div className="card" style={{ height: '100%' }}><div className="ic" style={{ background: bg }}>{icon}</div><h3>{t}</h3><p>{d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function FeesPage() {
  const [yearly, setYearly] = useState(true);
  const rows: [string, string, string, string][] = [
    ['JEE Main + Advanced (11/12)', '₹4,500 / mahina', '₹45,000 / saal', 'Study material + test series shamil (demo)'],
    ['NEET-UG (11/12)', '₹4,500 / mahina', '₹45,000 / saal', 'NCERT notes + full mocks shamil (demo)'],
    ['Dropper Batch (JEE/NEET)', '₹5,000 / mahina', '₹50,000 / saal', 'Roz test + doubt room (demo)'],
    ['Boards Class 12', '₹2,500 / mahina', '₹25,000 / saal', 'Sample papers shamil (demo)'],
    ['Boards Class 10', '₹2,000 / mahina', '₹20,000 / saal', 'Revision plan shamil (demo)'],
    ['Foundation Class 8–10', '₹1,500 / mahina', '₹15,000 / saal', 'Olympiad base shamil (demo)'],
  ];
  return (
    <>
      <PageHero crumb="Fees & Scholarships" title={<>Fees saaf, chhupa<br />kuch bhi nahi.</>} sub="Neeche ki saari fees demo sample hain — asal fees, kist aur scholarship ke niyam institute se confirm karein." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="seg" style={{ background: '#fff', border: '1px solid var(--line)', marginBottom: 26 }} role="tablist" aria-label="Fees ka samay chuno">
            <button role="tab" aria-selected={!yearly} className={!yearly ? 'on' : ''} style={!yearly ? {} : { color: 'var(--muted)' }} onClick={() => setYearly(false)}>Mahina-wise (Demo)</button>
            <button role="tab" aria-selected={yearly} className={yearly ? 'on' : ''} style={yearly ? {} : { color: 'var(--muted)' }} onClick={() => setYearly(true)}>Saal-bhar (Demo)</button>
          </div>
          <Reveal>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Course</th><th>{yearly ? 'Saal ki fees (demo)' : 'Mahine ki fees (demo)'}</th><th>Shamil hai</th><th></th></tr></thead>
                <tbody>
                  {rows.map(r => (
                    <tr key={r[0]}>
                      <td><b>{r[0]}</b></td>
                      <td style={{ fontWeight: 800, fontSize: 17 }}>{yearly ? r[2] : r[1]}</td>
                      <td style={{ color: 'var(--muted)' }}>{r[3]}</td>
                      <td><Link href="/admission" style={{ color: 'var(--indigo)', fontWeight: 800, whiteSpace: 'nowrap' }}>Free demo →</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
          <div className="section-head" style={{ marginTop: 90 }}>
            <span className="eyebrow">Scholarships (Demo)</span>
            <h2>Mehnat ka inaam, fees me chhoot.</h2>
            <p>Neeche ke scholarship niyam demo sample hain.</p>
          </div>
          <div className="grid3">
            {[
              ['Aarohan Scholarship Test', 'Har saal ek scholarship test (demo) — achhe score par fees me badi chhoot. Tareekh institute ghoshit karega.'],
              ['Board Merit Chhoot', 'Pichhli class me achhe number laane walon ke liye fees me chhoot (demo niyam).'],
              ['Bhai-Behen / Sibling', 'Ek hi parivaar ke do bachchon par dusre ki fees me chhoot (demo niyam).'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 110}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="ic" style={{ background: ['linear-gradient(140deg,#FBBF24,#F59E0B)', 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'linear-gradient(140deg,#14B8A6,#0D9488)'][i] }}>{I.trophy}</div>
                  <span className="demo-tag" style={{ marginBottom: 12 }}>Demo niyam</span>
                  <h3 style={{ marginTop: 12 }}>{t}</h3><p>{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function AdmissionPage() {
  const [form, setForm] = useState({ name: '', phone: '', course: '', cls: '', time: '', mode: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const [toast, setToast] = useState('');
  const set = (k: string, v: string) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };
  const submit = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 3) e.name = 'Student ka poora naam likho.';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Sahi 10-ank ka mobile number likho.';
    if (!form.course) e.course = 'Course chuno.';
    if (!form.cls) e.cls = 'Class chuno.';
    if (!form.time) e.time = 'Batch ka samay chuno.';
    if (!form.mode) e.mode = 'Demo class ka tareeka chuno.';
    setErrors(e);
    if (Object.keys(e).length) { setToast('Kuch jaankari baaki hai — laal nishaan wale khane bharo.'); setTimeout(() => setToast(''), 3600); return; }
    setDone(true);
  };
  return (
    <>
      <PageHero crumb="Admission / Free Demo" title={<>Pehli seedhi muft hai —<br />demo class book karo.</>} sub="Form bharo, hum demo class ka samay pakka karke batayenge. Ye demo website hai — form asal me kahin nahi jaata." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="form-grid">
            <Reveal>
              <div className="card" style={{ padding: 'clamp(26px,3.6vw,42px)' }}>
                {done ? (
                  <div className="success-box">
                    <div className="success-ring">
                      <svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12.5 5 5L20 6.5" /></svg>
                    </div>
                    <h3 style={{ fontSize: 30, marginBottom: 12 }}>Dhanyavaad, {form.name.split(' ')[0]}!</h3>
                    <p style={{ color: 'var(--muted)', lineHeight: 1.7, maxWidth: 440, margin: '0 auto 8px' }}>
                      Aapki free demo class ki request mil gayi hai (demo): <b style={{ color: 'var(--ink)' }}>{form.course}</b>, {form.cls}, {form.time}, {form.mode}.
                    </p>
                    <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>Asal website par institute isi number par call karke samay pakka karega: <b style={{ color: 'var(--ink)' }}>{form.phone}</b></p>
                    <button className="btn btn-ghost" style={{ marginTop: 26 }} onClick={() => { setDone(false); setForm({ name: '', phone: '', course: '', cls: '', time: '', mode: '' }); }}>Ek aur form bharo</button>
                  </div>
                ) : (
                  <>
                    <h3 style={{ fontSize: 27, marginBottom: 6 }}>Free Demo Class Form</h3>
                    <p style={{ marginBottom: 26 }}>Saare khane bharna zaroori hai. <span className="demo-tag" style={{ marginLeft: 6 }}>Demo form</span></p>
                    <div className="field">
                      <label htmlFor="adm-name">Student ka naam</label>
                      <input id="adm-name" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Jaise: Aarav Sharma" autoComplete="name" />
                      {errors.name && <div className="err">{errors.name}</div>}
                    </div>
                    <div className="field">
                      <label htmlFor="adm-phone">Mobile number (WhatsApp)</label>
                      <input id="adm-phone" value={form.phone} onChange={e => set('phone', e.target.value.replace(/[^\d]/g, '').slice(0, 10))} placeholder="10-ank ka number" inputMode="numeric" autoComplete="tel" />
                      {errors.phone && <div className="err">{errors.phone}</div>}
                    </div>
                    <Select label="Course chuno" value={form.course} onChange={v => set('course', v)} placeholder="Course chuno…"
                      options={['JEE Main + Advanced', 'NEET-UG', 'Boards — Class 10', 'Boards — Class 12', 'Foundation — Class 8 to 10']} error={errors.course} />
                    <Select label="Class chuno" value={form.cls} onChange={v => set('cls', v)} placeholder="Class chuno…"
                      options={['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Dropper']} error={errors.cls} />
                    <Select label="Batch ka samay" value={form.time} onChange={v => set('time', v)} placeholder="Samay chuno…"
                      options={['Subah 7:00 – 10:00 AM', 'Dopahar 10:30 AM – 2:30 PM', 'Shaam 4:00 – 7:30 PM', 'Weekend Sat–Sun']} error={errors.time} />
                    <Select label="Demo class ka tareeka" value={form.mode} onChange={v => set('mode', v)} placeholder="Tareeka chuno…"
                      options={['Institute aakar (Offline)', 'Online live class']} error={errors.mode} />
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: 6 }} onClick={submit}>Free Demo Class Book Karo {I.arrow}</button>
                    <p style={{ fontSize: 13, textAlign: 'center', marginTop: 14 }}>Koi fees nahi · Koi zabardasti nahi · Demo website — data save nahi hota</p>
                  </>
                )}
              </div>
            </Reveal>
            <div style={{ display: 'grid', gap: 20 }}>
              {[
                [I.target, 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'Step 1 — Form bharo', 'Naam, number aur course chuno. Ek minute se bhi kam samay lagega.'],
                [I.phone, 'linear-gradient(140deg,#14B8A6,#0D9488)', 'Step 2 — Call aayegi (demo)', 'Asal website par institute call karke demo class ka din aur samay pakka karega.'],
                [I.book, 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'Step 3 — Class attend karo', 'Poori class baith kar dekho, teacher se sawaal poochho, phir faisla karo.'],
              ].map(([icon, bg, t, d]: any, i) => (
                <Reveal key={t} delay={i * 110}>
                  <div className="card"><div className="ic" style={{ background: bg }}>{icon}</div><h3 style={{ fontSize: 21 }}>{t}</h3><p>{d}</p></div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Toast msg={toast} />
    </>
  );
}

/* procedural gallery art — no stock images */
export function GalleryArt({ kind, seed }: { kind: number; seed: number }) {
  const palettes = [
    ['#4F46E5', '#14B8A6', '#FBBF24'], ['#0D9488', '#6C60EB', '#F59E0B'], ['#F59E0B', '#4F46E5', '#14B8A6'],
    ['#3730A3', '#FBBF24', '#14B8A6'], ['#14B8A6', '#F59E0B', '#6C60EB'], ['#6C60EB', '#F59E0B', '#0D9488'],
  ];
  const [a, b, c] = palettes[seed % palettes.length];
  return (
    <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%' }} aria-hidden>
      <defs>
        <linearGradient id={`g${seed}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#g${seed})`} />
      <circle cx="660" cy="110" r="150" fill={c} opacity=".35" />
      <circle cx="110" cy="510" r="120" fill="#FFFFFF" opacity=".16" />
      {kind === 0 && (<g>{[0, 1, 2, 3, 4].map(i => <rect key={i} x={150 + i * 105} y={470 - i * 78} width="105" height={78 + i * 78} rx="10" fill="#FFFFFF" opacity={.35 + i * .14} />)}<circle cx="700" cy="90" r="34" fill={c} /></g>)}
      {kind === 1 && (<g fill="none" stroke="#FFFFFF" strokeWidth="7" opacity=".9"><ellipse cx="400" cy="300" rx="250" ry="95" /><ellipse cx="400" cy="300" rx="250" ry="95" transform="rotate(60 400 300)" /><ellipse cx="400" cy="300" rx="250" ry="95" transform="rotate(120 400 300)" /></g>)}
      {kind === 1 && <circle cx="400" cy="300" r="46" fill={c} />}
      {kind === 2 && (<g><path d="M400 190 C320 140 210 130 130 150 L130 460 C210 440 320 450 400 500 C480 450 590 440 670 460 L670 150 C590 130 480 140 400 190Z" fill="#FFFCF2" /><path d="M400 190 L400 500" stroke={a} strokeWidth="8" />{[0, 1, 2, 3].map(i => <g key={i}><rect x="180" y={225 + i * 55} width="160" height="15" rx="7" fill={a} opacity=".5" /><rect x="460" y={225 + i * 55} width="160" height="15" rx="7" fill={b} opacity=".5" /></g>)}</g>)}
      {kind === 3 && (<g>{[0, 1, 2].map(r => [0, 1, 2, 3].map(col => <rect key={`${r}-${col}`} x={150 + col * 135} y={140 + r * 130} width="100" height="95" rx="14" fill="#FFFFFF" opacity={(r + col) % 3 === 0 ? .95 : .4} />))}</g>)}
      {kind === 4 && (<g fill="none" stroke="#FFFFFF" strokeWidth="6" opacity=".85"><circle cx="400" cy="300" r="190" />{[0, 1, 2, 3, 4].map(i => <line key={i} x1={400 - 190 + i * 95} y1="118" x2={400 - 190 + i * 95} y2="482" />)}{[0, 1, 2].map(i => <ellipse key={i} cx="400" cy="300" rx="190" ry={60 + i * 55} />)}</g>)}
      {kind === 5 && (<g>{[0, 1, 2, 3].map(i => <rect key={i} x={230 + i * 14} y={440 - i * 72} width={340 - i * 28} height="66" rx="12" fill={[a, b, c, '#FFFFFF'][i]} opacity=".95" />)}<circle cx="400" cy="120" r="40" fill={c} /></g>)}
    </svg>
  );
}

const GALLERY = [
  ['Seedhiyon wali subah', 'Campus diorama — demo art', 0], ['Atom lab', 'Physics ki duniya — demo art', 1],
  ['Khuli kitaab', 'Library corner — demo art', 2], ['Classroom ki khidkiyan', 'Roshni bhari class — demo art', 3],
  ['Globe room', 'Geography aur sapne — demo art', 4], ['Kitaabon ka pahad', 'Roz ki practice — demo art', 5],
];
export function GalleryPage() {
  const [open, setOpen] = useState(-1);
  useLock(open >= 0);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(-1); };
    window.addEventListener('keydown', esc);
    return () => window.removeEventListener('keydown', esc);
  }, []);
  const item = open >= 0 ? GALLERY[open] : null;
  return (
    <>
      <PageHero crumb="Gallery" title={<>Campus ki jhalak,<br />rangon me.</>} sub="Ye saari tasveerein demo art hain (computer se bani hui) — asal campus ki photos institute apni website par lagayega. Kisi par bhi click karo, bada dikhega." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="gal-grid">
            {GALLERY.map(([t, s, kind]: any, i) => (
              <Reveal key={t} delay={(i % 3) * 100}>
                <button className="gal-tile" onClick={() => setOpen(i)} aria-label={`${t} bada dekho`}>
                  <span className="art"><GalleryArt kind={kind} seed={i} /></span>
                  <span className="gal-cap"><b>{t}</b><span>{s}</span></span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <div className={`lightbox${item ? ' open' : ''}`} onClick={() => setOpen(-1)} role="dialog" aria-modal="true" aria-label="Gallery lightbox">
        {item && (
          <div className="lightbox-card" onClick={e => e.stopPropagation()}>
            <div className="lightbox-art"><GalleryArt kind={item[2] as number} seed={open} /></div>
            <div className="lightbox-body">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
                <div>
                  <h3 style={{ fontSize: 27 }}>{item[0]}</h3>
                  <p style={{ color: 'var(--muted)', marginTop: 6 }}>{item[1]} · {open + 1} / {GALLERY.length}</p>
                </div>
                <div className="lightbox-nav">
                  <button className="icon-btn" aria-label="Pichhli tasveer" onClick={() => setOpen((open + GALLERY.length - 1) % GALLERY.length)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12H5m6-7-7 7 7 7" /></svg>
                  </button>
                  <button className="icon-btn" aria-label="Agli tasveer" onClick={() => setOpen((open + 1) % GALLERY.length)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-7 7 7-7 7" /></svg>
                  </button>
                  <button className="icon-btn" aria-label="Band karo" onClick={() => setOpen(-1)}>{I.close}</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

const FAQS = [
  ['Free demo class kaise milegi?', 'Admission page par form bharo — naam, mobile number, course aur samay chuno. Asal website par institute call karke demo class ka din pakka karega. Demo class bilkul muft hai, koi zabardasti nahi. (Demo jaankari)'],
  ['Batch me kitne students hote hain?', 'Batch jaan-bujh kar chhota rakha jata hai taaki teacher har student par dhyaan de sake. Asal sankhya course ke hisaab se institute batayega. (Demo jaankari)'],
  ['Fees kist (installment) me de sakte hain?', 'Haan, fees aasan kiston me dene ki suvidha rakhi gayi hai (demo niyam). Kist ki jaankari admission ke samay saaf bata di jaati hai — chhupa kharcha koi nahi.'],
  ['Study material aur test series fees me shamil hai?', 'Demo fees ke hisaab se study material, DPP aur test series fees me shamil dikhaye gaye hain. Asal website par institute ye saaf likhega ki kya-kya shamil hai.'],
  ['Online class bhi hai kya?', 'Demo form me offline aur online dono vikalp diye gaye hain. Asal suvidha institute ke hisaab se hogi — admission se pehle confirm kar lein.'],
  ['Scholarship kaise milegi?', 'Scholarship test aur board merit ke aadhar par fees me chhoot ka demo niyam Fees page par diya hai. Asal tareekh aur niyam institute ghoshit karega.'],
  ['Beech session me admission ho sakta hai?', 'Haan (demo niyam) — peeche chhoota hua syllabus cover karne ke liye extra doubt classes di jaati hain taaki student batch ke saath chal sake.'],
];
export function FaqPage() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero crumb="FAQ" title={<>Sawaal? Jawaab<br />yahi milega.</>} sub="Aksar poochhe jaane wale sawaal. Jawab demo jaankari par aadharit hain — asal niyam institute se confirm karein." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap" style={{ maxWidth: 860 }}>
          {FAQS.map(([q, a], i) => (
            <Reveal key={q} delay={Math.min(i, 3) * 80}>
              <div className={`faq-item${open === i ? ' open' : ''}`}>
                <button className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                  <span>{q}</span>
                  <span className="plus"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round"><path d="M12 4v16M4 12h16" /></svg></span>
                </button>
                <div className="faq-a"><div><p>{a}</p></div></div>
              </div>
            </Reveal>
          ))}
          <Reveal>
            <div className="card" style={{ marginTop: 26, display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
              <div><h3 style={{ fontSize: 24 }}>Jawaab nahi mila?</h3><p style={{ marginTop: 6 }}>Contact page se seedha poochho — ya free demo me aakar khud dekh lo.</p></div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn btn-ghost">Contact Karo</Link>
                <Link href="/admission" className="btn btn-primary">Free Demo {I.arrow}</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', topic: '', msg: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);
  const set = (k: string, v: string) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })); };
  const submit = () => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 3) e.name = 'Apna naam likho.';
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Sahi 10-ank ka mobile number likho.';
    if (!form.topic) e.topic = 'Vishay chuno.';
    if (form.msg.trim().length < 8) e.msg = 'Apna sawaal thoda vistaar se likho.';
    setErrors(e);
    if (!Object.keys(e).length) setDone(true);
  };
  return (
    <>
      <PageHero crumb="Contact" title={<>Baat karo — hum<br />sunne ke liye hain.</>} sub="Neeche ka pata, number aur email demo sample hain. Asal website par institute apni asal jaankari bharega." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="form-grid">
            <div style={{ display: 'grid', gap: 20 }}>
              {[
                [I.pin, 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'Pata (Demo)', 'Aarohan Classes, Demo Nagar, Sample Road — asal pata institute bharega.'],
                [I.phone, 'linear-gradient(140deg,#14B8A6,#0D9488)', 'Phone / WhatsApp (Demo)', '+91 00000 00000 — subah 8 se raat 8 baje tak (demo samay).'],
                [I.mail, 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'Email (Demo)', 'hello@aarohanclasses.demo — asal email institute ka hoga.'],
                [I.clock, 'linear-gradient(140deg,#4F46E5,#0D9488)', 'Office samay (Demo)', 'Somvaar – Shanivaar, subah 8:00 – raat 8:00. Ravivaar test day.'],
              ].map(([icon, bg, t, d]: any, i) => (
                <Reveal key={t} delay={i * 90}>
                  <div className="card" style={{ display: 'flex', gap: 18, alignItems: 'flex-start' }}>
                    <div className="ic" style={{ background: bg, marginBottom: 0, flex: 'none' }}>{icon}</div>
                    <div><h3 style={{ fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6 }}>{d}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={120}>
              <div className="card" style={{ padding: 'clamp(26px,3.6vw,42px)' }}>
                {done ? (
                  <div className="success-box">
                    <div className="success-ring"><svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m4 12.5 5 5L20 6.5" /></svg></div>
                    <h3 style={{ fontSize: 28, marginBottom: 12 }}>Sandesh mil gaya (demo)!</h3>
                    <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>Asal website par institute aapko <b style={{ color: 'var(--ink)' }}>{form.phone}</b> par jawab dega. Tab tak free demo class book karke khud dekh lo.</p>
                    <Link href="/admission" className="btn btn-primary" style={{ marginTop: 24 }}>Free Demo Book Karo {I.arrow}</Link>
                  </div>
                ) : (
                  <>
                    <h3 style={{ fontSize: 26, marginBottom: 6 }}>Sandesh bhejo</h3>
                    <p style={{ marginBottom: 24 }}><span className="demo-tag">Demo form — data save nahi hota</span></p>
                    <div className="field">
                      <label htmlFor="ct-name">Aapka naam</label>
                      <input id="ct-name" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Apna naam likho" />
                      {errors.name && <div className="err">{errors.name}</div>}
                    </div>
                    <div className="field">
                      <label htmlFor="ct-phone">Mobile number</label>
                      <input id="ct-phone" value={form.phone} onChange={e => set('phone', e.target.value.replace(/[^\d]/g, '').slice(0, 10))} placeholder="10-ank ka number" inputMode="numeric" />
                      {errors.phone && <div className="err">{errors.phone}</div>}
                    </div>
                    <Select label="Vishay chuno" value={form.topic} onChange={v => set('topic', v)} placeholder="Vishay chuno…"
                      options={['Admission ki jaankari', 'Fees aur scholarship', 'Batch timings', 'Free demo class', 'Kuch aur']} error={errors.topic} />
                    <div className="field">
                      <label htmlFor="ct-msg">Aapka sawaal</label>
                      <textarea id="ct-msg" rows={4} value={form.msg} onChange={e => set('msg', e.target.value)} placeholder="Apna sawaal yahan likho…" style={{ resize: 'vertical' }} />
                      {errors.msg && <div className="err">{errors.msg}</div>}
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }} onClick={submit}>Sandesh Bhejo {I.arrow}</button>
                  </>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
