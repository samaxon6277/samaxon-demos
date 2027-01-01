'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { I, PageHero, Reveal, Select, Toast, useLock } from './ui';

export const COURSES = [
  { name: 'JEE Main + Advanced', cls: 'Class 11, 12 & Dropper', icon: I.sigma, color: 'linear-gradient(140deg,#6C60EB,#4F46E5)', desc: 'Physics, Chemistry and Maths — from core concepts to advanced problem-solving. Daily practice sheets, two tests a week and a doubt session after every test.', batches: [['Morning Batch', '7:00 – 10:00 AM'], ['Evening Batch', '4:00 – 7:30 PM'], ['Dropper Batch', '10:30 AM – 2:30 PM']], tags: ['Small batch (demo)', 'Daily DPP', 'Test series'] },
  { name: 'NEET-UG', cls: 'Class 11, 12 & Dropper', icon: I.flask, color: 'linear-gradient(140deg,#14B8A6,#0D9488)', desc: 'The strongest focus on Biology — NCERT line by line, diagram practice and full 180-question mock tests in the exact exam pattern.', batches: [['Morning Batch', '7:00 – 10:00 AM'], ['Evening Batch', '4:00 – 7:30 PM'], ['Dropper Batch', '10:30 AM – 2:30 PM']], tags: ['NCERT focus', 'Full mocks', 'Diagram practice'] },
  { name: 'Boards — Class 10 & 12', cls: 'CBSE / State Board (Demo)', icon: I.book, color: 'linear-gradient(140deg,#FBBF24,#F59E0B)', desc: 'Answer-writing practice in the board pattern, sample papers and a revision plan. Maths, Science, English and Social Science — all in one place.', batches: [['Class 10', '3:30 – 6:30 PM'], ['Class 12 Science', '4:00 – 7:30 PM'], ['Class 12 Commerce', '5:00 – 7:00 PM']], tags: ['Answer writing', 'Sample papers', 'Revision plan'] },
  { name: 'Foundation — Class 8 to 10', cls: 'Olympiad + NTSE base (Demo)', icon: I.atom, color: 'linear-gradient(140deg,#4F46E5,#0D9488)', desc: 'Maths and Science foundations so strong that JEE and NEET feel easier later. Concepts, curiosity and daily practice — never rote learning.', batches: [['Class 8–9', '4:00 – 6:00 PM'], ['Class 10 Foundation', '6:00 – 8:00 PM'], ['Weekend Batch', 'Sat–Sun 10 AM – 1 PM']], tags: ['Concept first', 'Olympiad base', 'Daily practice'] },
];

export function CoursesPage() {
  const [tab, setTab] = useState(0);
  return (
    <>
      <PageHero crumb="Courses & Batches" title={<>Every goal has<br />its own path.</>} sub="JEE, NEET, Boards or Foundation — every course has a small batch, daily practice and personal attention. The timings below are demo samples." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="seg" style={{ background: '#fff', border: '1px solid var(--line)', marginBottom: 34 }} role="tablist" aria-label="Choose a course">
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
                    <span style={{ display: 'block', color: 'var(--muted)', fontSize: 13.5, marginTop: 6 }}>Monday – Saturday (demo)</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 32 }}>
                <Link href="/admission" className="btn btn-primary">Book a free demo of this course {I.arrow}</Link>
                <Link href="/fees" className="btn btn-ghost">View fees</Link>
              </div>
            </div>
          </Reveal>

          <div className="section-head" style={{ marginTop: 90 }}>
            <span className="eyebrow">The Aarohan Way</span>
            <h2>Learning that climbs, step by step.</h2>
          </div>
          <div className="grid3">
            {[
              [I.target, 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'A daily target', 'A small practice sheet after every class. Small daily wins build big goals — backlogs never pile up.'],
              [I.users, 'linear-gradient(140deg,#14B8A6,#0D9488)', 'Small batches, close attention', 'Batches are kept small so teachers know every student by name and catch weaknesses early. (Demo description)'],
              [I.trophy, 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'Test, then improve', 'After every test, a list of mistakes and a doubt session. More important than marks: never repeating the same mistake.'],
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
  ['Demo Teacher A', 'Physics — JEE/NEET', 'Known for turning concepts into stories (demo description). Mechanics and Electrodynamics are particular favourites.', 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'A'],
  ['Demo Teacher B', 'Chemistry — JEE/NEET', 'Master of Organic reaction maps and Physical Chemistry formula shortcuts alike (demo description).', 'linear-gradient(140deg,#14B8A6,#0D9488)', 'B'],
  ['Demo Teacher C', 'Maths — JEE/Boards', 'Teaches students to climb Calculus step by step, like a staircase (demo description).', 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'C'],
  ['Demo Teacher D', 'Biology — NEET', 'Every NCERT line and every diagram — with understanding, not rote learning (demo description).', 'linear-gradient(140deg,#0D9488,#4F46E5)', 'D'],
  ['Demo Teacher E', 'Foundation — Maths/Science', 'Sparking curiosity in Classes 8–10 is the whole job (demo description).', 'linear-gradient(140deg,#F59E0B,#DB2777)', 'E'],
  ['Demo Teacher F', 'English & SST — Boards', 'Works closely on answer-writing and presentation (demo description).', 'linear-gradient(140deg,#4F46E5,#14B8A6)', 'F'],
];
export function FacultyPage() {
  return (
    <>
      <PageHero crumb="Faculty" title={<>Teachers who climb<br />the steps with you.</>} sub="All names and descriptions below are demo samples — a real institute would add its actual faculty details to its own website." />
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
                <h3 style={{ fontSize: 26 }}>Want to meet a teacher?</h3>
                <p style={{ marginTop: 8 }}>Learn in a free demo class and see for yourself — take admission only if you like it.</p>
              </div>
              <Link href="/admission" className="btn btn-primary">Book a Free Demo {I.arrow}</Link>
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
      <PageHero crumb="Results" title={<>Results, stated plainly —<br />no fake claims.</>} sub="This page is a demo sample. There are no claims here about real toppers, ranks or selections — a real institute would show its results only with a verified record." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <Reveal>
            <div className="card" style={{ borderColor: '#FCD34D', background: '#FFFBEB', marginBottom: 28 }}>
              <span className="demo-tag">Important note</span>
              <h3 style={{ fontSize: 25, margin: '14px 0 10px' }}>The cards below are design samples only.</h3>
              <p>Names, exams and score bars are all fictional demo data. No real student photo, rank or selection is claimed anywhere on this demo website.</p>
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
                  <p style={{ fontSize: 13, marginTop: 9 }}>Sample score bar — not a real score</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="section-head" style={{ marginTop: 90 }}>
            <span className="eyebrow">Beyond the Numbers</span>
            <h2>The real result is a daily habit.</h2>
            <p>Mistake correction after tests, daily practice sheets and progress reports for parents — this system wins the long race. (Demo description)</p>
          </div>
          <div className="grid3">
            {[
              [I.target, 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'Weekly test + analysis', 'A test every week, then a chapter-wise report of mistakes so weaknesses never stay hidden.'],
              [I.users, 'linear-gradient(140deg,#14B8A6,#0D9488)', 'Parent progress report', 'Once a month, sit with parents to review progress and the plan ahead. (Demo)'],
              [I.book, 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'Revision system', 'Three rounds of revision before exams — with notes, formula cards and full mock tests.'],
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
    ['JEE Main + Advanced (11/12)', '₹4,500 / month', '₹45,000 / year', 'Study material + test series included (demo)'],
    ['NEET-UG (11/12)', '₹4,500 / month', '₹45,000 / year', 'NCERT notes + full mocks included (demo)'],
    ['Dropper Batch (JEE/NEET)', '₹5,000 / month', '₹50,000 / year', 'Daily tests + doubt room (demo)'],
    ['Boards Class 12', '₹2,500 / month', '₹25,000 / year', 'Sample papers included (demo)'],
    ['Boards Class 10', '₹2,000 / month', '₹20,000 / year', 'Revision plan included (demo)'],
    ['Foundation Class 8–10', '₹1,500 / month', '₹15,000 / year', 'Olympiad foundation included (demo)'],
  ];
  return (
    <>
      <PageHero crumb="Fees & Scholarships" title={<>Clear fees,<br />nothing hidden.</>} sub="All fees below are demo samples — please confirm actual fees, instalments and scholarship rules with the institute." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="seg" style={{ background: '#fff', border: '1px solid var(--line)', marginBottom: 26 }} role="tablist" aria-label="Choose a fee period">
            <button role="tab" aria-selected={!yearly} className={!yearly ? 'on' : ''} style={!yearly ? {} : { color: 'var(--muted)' }} onClick={() => setYearly(false)}>Monthly (Demo)</button>
            <button role="tab" aria-selected={yearly} className={yearly ? 'on' : ''} style={yearly ? {} : { color: 'var(--muted)' }} onClick={() => setYearly(true)}>Yearly (Demo)</button>
          </div>
          <Reveal>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Course</th><th>{yearly ? 'Yearly fees (demo)' : 'Monthly fees (demo)'}</th><th>Included</th><th></th></tr></thead>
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
            <h2>Hard work, rewarded with lower fees.</h2>
            <p>The scholarship rules below are demo samples.</p>
          </div>
          <div className="grid3">
            {[
              ['Aarohan Scholarship Test', 'One scholarship test every year (demo) — a strong score earns a big fee reduction. Dates would be announced by the institute.'],
              ['Board Merit Concession', 'A fee concession for students who scored well in their previous class (demo rule).'],
              ['Sibling Concession', 'When two children from one family study here, the second receives a fee concession (demo rule).'],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 110}>
                <div className="card" style={{ height: '100%' }}>
                  <div className="ic" style={{ background: ['linear-gradient(140deg,#FBBF24,#F59E0B)', 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'linear-gradient(140deg,#14B8A6,#0D9488)'][i] }}>{I.trophy}</div>
                  <span className="demo-tag" style={{ marginBottom: 12 }}>Demo rule</span>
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
    if (form.name.trim().length < 3) e.name = 'Please enter the full name of the student.';
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s/g, ''))) e.phone = 'Please enter a valid 10-digit mobile number.';
    if (!form.course) e.course = 'Please choose a course.';
    if (!form.cls) e.cls = 'Please choose a class.';
    if (!form.time) e.time = 'Please choose a batch time.';
    if (!form.mode) e.mode = 'Please choose how you would like the demo class.';
    setErrors(e);
    if (Object.keys(e).length) { setToast('Some details are still missing — please fill the fields marked in red.'); setTimeout(() => setToast(''), 3600); return; }
    setDone(true);
  };
  return (
    <>
      <PageHero crumb="Admission / Free Demo" title={<>The first step is free —<br />book a demo class.</>} sub="Fill the form and we will confirm your demo class time. This is a demo website — the form is not sent anywhere." />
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
                    <h3 style={{ fontSize: 30, marginBottom: 12 }}>Thank you, {form.name.split(' ')[0]}!</h3>
                    <p style={{ color: 'var(--muted)', lineHeight: 1.7, maxWidth: 440, margin: '0 auto 8px' }}>
                      Your free demo class request has been received (demo): <b style={{ color: 'var(--ink)' }}>{form.course}</b>, {form.cls}, {form.time}, {form.mode}.
                    </p>
                    <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>On a real website, the institute would call this number to confirm the time: <b style={{ color: 'var(--ink)' }}>{form.phone}</b></p>
                    <button className="btn btn-ghost" style={{ marginTop: 26 }} onClick={() => { setDone(false); setForm({ name: '', phone: '', course: '', cls: '', time: '', mode: '' }); }}>Fill another form</button>
                  </div>
                ) : (
                  <>
                    <h3 style={{ fontSize: 27, marginBottom: 6 }}>Free Demo Class Form</h3>
                    <p style={{ marginBottom: 26 }}>All fields are required. <span className="demo-tag" style={{ marginLeft: 6 }}>Demo form</span></p>
                    <div className="field">
                      <label htmlFor="adm-name">Student name</label>
                      <input id="adm-name" value={form.name} onChange={e => set('name', e.target.value)} placeholder="E.g. Aarav Sharma" autoComplete="name" />
                      {errors.name && <div className="err">{errors.name}</div>}
                    </div>
                    <div className="field">
                      <label htmlFor="adm-phone">Mobile number (WhatsApp)</label>
                      <input id="adm-phone" value={form.phone} onChange={e => set('phone', e.target.value.replace(/[^\d]/g, '').slice(0, 10))} placeholder="10-digit number" inputMode="numeric" autoComplete="tel" />
                      {errors.phone && <div className="err">{errors.phone}</div>}
                    </div>
                    <Select label="Choose a course" value={form.course} onChange={v => set('course', v)} placeholder="Choose a course…"
                      options={['JEE Main + Advanced', 'NEET-UG', 'Boards — Class 10', 'Boards — Class 12', 'Foundation — Class 8 to 10']} error={errors.course} />
                    <Select label="Choose a class" value={form.cls} onChange={v => set('cls', v)} placeholder="Choose a class…"
                      options={['Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12', 'Dropper']} error={errors.cls} />
                    <Select label="Batch time" value={form.time} onChange={v => set('time', v)} placeholder="Choose a time…"
                      options={['Morning 7:00 – 10:00 AM', 'Afternoon 10:30 AM – 2:30 PM', 'Evening 4:00 – 7:30 PM', 'Weekend Sat–Sun']} error={errors.time} />
                    <Select label="Demo class format" value={form.mode} onChange={v => set('mode', v)} placeholder="Choose a format…"
                      options={['At the institute (offline)', 'Online live class']} error={errors.mode} />
                    <button className="btn btn-primary" style={{ width: '100%', marginTop: 6 }} onClick={submit}>Book a Free Demo Class {I.arrow}</button>
                    <p style={{ fontSize: 13, textAlign: 'center', marginTop: 14 }}>No fees · No pressure · Demo website — no data is saved</p>
                  </>
                )}
              </div>
            </Reveal>
            <div style={{ display: 'grid', gap: 20 }}>
              {[
                [I.target, 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'Step 1 — Fill the form', 'Your name, number and course. It takes less than a minute.'],
                [I.phone, 'linear-gradient(140deg,#14B8A6,#0D9488)', 'Step 2 — A confirmation call (demo)', 'On a real website, the institute would call to confirm the day and time of your demo class.'],
                [I.book, 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'Step 3 — Attend the class', 'Sit through the full class, ask the teacher your questions, then decide.'],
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
  ['Morning on the steps', 'Campus diorama — demo art', 0], ['Atom lab', 'The world of Physics — demo art', 1],
  ['Open book', 'Library corner — demo art', 2], ['Classroom windows', 'A classroom full of light — demo art', 3],
  ['Globe room', 'Geography and dreams — demo art', 4], ['A mountain of books', 'Daily practice — demo art', 5],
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
      <PageHero crumb="Gallery" title={<>A glimpse of campus,<br />in colour.</>} sub="All these images are demo art (made on a computer) — a real institute would add photos of its actual campus. Click any image to see it larger." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="gal-grid">
            {GALLERY.map(([t, s, kind]: any, i) => (
              <Reveal key={t} delay={(i % 3) * 100}>
                <button className="gal-tile" onClick={() => setOpen(i)} aria-label={`${t} — view larger`}>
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
                  <button className="icon-btn" aria-label="Previous image" onClick={() => setOpen((open + GALLERY.length - 1) % GALLERY.length)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M20 12H5m6-7-7 7 7 7" /></svg>
                  </button>
                  <button className="icon-btn" aria-label="Next image" onClick={() => setOpen((open + 1) % GALLERY.length)}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h15m-6-7 7 7-7 7" /></svg>
                  </button>
                  <button className="icon-btn" aria-label="Close" onClick={() => setOpen(-1)}>{I.close}</button>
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
  ['How do I get a free demo class?', 'Fill the form on the Admission page — name, mobile number, course and time. On a real website, the institute would call to confirm the demo class day. The demo class is completely free, with no pressure. (Demo information)'],
  ['How many students are in a batch?', 'Batches are deliberately kept small so teachers can give every student attention. The exact size depends on the course and would be confirmed by the institute. (Demo information)'],
  ['Can fees be paid in instalments?', 'Yes, fees can be paid in easy instalments (demo rule). Instalment details are explained clearly at admission — there are no hidden charges.'],
  ['Are study material and the test series included in the fees?', 'In these demo fees, study material, practice sheets and the test series are shown as included. On a real website, the institute would state clearly what is included.'],
  ['Are online classes available too?', 'The demo form offers both offline and online options. Actual availability depends on the institute — please confirm before admission.'],
  ['How can I get a scholarship?', 'Demo rules for fee concessions through a scholarship test and board merit are given on the Fees page. Actual dates and rules would be announced by the institute.'],
  ['Can I take admission mid-session?', 'Yes (demo rule) — extra doubt classes cover the syllabus already taught, so the student can keep pace with the batch.'],
];
export function FaqPage() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <PageHero crumb="FAQ" title={<>Questions?<br />Answers, right here.</>} sub="Frequently asked questions. Answers are based on demo information — please confirm actual rules with the institute." />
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
              <div><h3 style={{ fontSize: 24 }}>Did not find your answer?</h3><p style={{ marginTop: 6 }}>Ask directly on the Contact page — or come to a free demo and see for yourself.</p></div>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn btn-ghost">Contact Us</Link>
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
    if (form.name.trim().length < 3) e.name = 'Please enter your name.';
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Please enter a valid 10-digit mobile number.';
    if (!form.topic) e.topic = 'Please choose a subject.';
    if (form.msg.trim().length < 8) e.msg = 'Please describe your question in a little more detail.';
    setErrors(e);
    if (!Object.keys(e).length) setDone(true);
  };
  return (
    <>
      <PageHero crumb="Contact" title={<>Talk to us —<br />we are here to listen.</>} sub="The address, number and email below are demo samples. On a real website, the institute would add its actual details." />
      <section className="section" style={{ paddingTop: 30 }}>
        <div className="wrap">
          <div className="form-grid">
            <div style={{ display: 'grid', gap: 20 }}>
              {[
                [I.pin, 'linear-gradient(140deg,#6C60EB,#4F46E5)', 'Address (Demo)', 'Aarohan Classes, Demo Nagar, Sample Road — a real institute would add its actual address.'],
                [I.phone, 'linear-gradient(140deg,#14B8A6,#0D9488)', 'Phone / WhatsApp (Demo)', '+91 00000 00000 — 8 AM to 8 PM (demo hours).'],
                [I.mail, 'linear-gradient(140deg,#FBBF24,#F59E0B)', 'Email (Demo)', 'hello@aarohanclasses.demo — the real email would belong to the institute.'],
                [I.clock, 'linear-gradient(140deg,#4F46E5,#0D9488)', 'Office hours (Demo)', 'Monday – Saturday, 8:00 AM – 8:00 PM. Sunday is test day.'],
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
                    <h3 style={{ fontSize: 28, marginBottom: 12 }}>Message received (demo)!</h3>
                    <p style={{ color: 'var(--muted)', lineHeight: 1.7 }}>On a real website, the institute would reply to you on <b style={{ color: 'var(--ink)' }}>{form.phone}</b>. Until then, book a free demo class and see for yourself.</p>
                    <Link href="/admission" className="btn btn-primary" style={{ marginTop: 24 }}>Book a Free Demo {I.arrow}</Link>
                  </div>
                ) : (
                  <>
                    <h3 style={{ fontSize: 26, marginBottom: 6 }}>Send a message</h3>
                    <p style={{ marginBottom: 24 }}><span className="demo-tag">Demo form — no data is saved</span></p>
                    <div className="field">
                      <label htmlFor="ct-name">Your name</label>
                      <input id="ct-name" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Enter your name" />
                      {errors.name && <div className="err">{errors.name}</div>}
                    </div>
                    <div className="field">
                      <label htmlFor="ct-phone">Mobile number</label>
                      <input id="ct-phone" value={form.phone} onChange={e => set('phone', e.target.value.replace(/[^\d]/g, '').slice(0, 10))} placeholder="10-digit number" inputMode="numeric" />
                      {errors.phone && <div className="err">{errors.phone}</div>}
                    </div>
                    <Select label="Choose a subject" value={form.topic} onChange={v => set('topic', v)} placeholder="Choose a subject…"
                      options={['Admission information', 'Fees and scholarships', 'Batch timings', 'Free demo class', 'Something else']} error={errors.topic} />
                    <div className="field">
                      <label htmlFor="ct-msg">Your question</label>
                      <textarea id="ct-msg" rows={4} value={form.msg} onChange={e => set('msg', e.target.value)} placeholder="Write your question here…" style={{ resize: 'vertical' }} />
                      {errors.msg && <div className="err">{errors.msg}</div>}
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }} onClick={submit}>Send Message {I.arrow}</button>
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
