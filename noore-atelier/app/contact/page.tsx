'use client';
import { useState } from 'react';

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [fragrance, setFragrance] = useState('Amber Oud');
  const [open, setOpen] = useState(false);
  return (
    <main className="page">
      <p className="kicker">Contact / Order</p>
      <h1 className="h-mid">Apni khushboo<br />mangwao</h1>
      <p className="lead">Demo form hai — asal order ke liye SamaXon se sampark karein. Form bharne par yahi page par jawab milega, koi browser popup nahi.</p>
      {sent ? (
        <div className="tile" style={{ maxWidth: 560, marginTop: 44 }}>
          <h3>Shukriya, note ho gaya</h3>
          <p>{fragrance} ke liye aapki baat mil gayi hai (demo). Asal site par ye seedha WhatsApp par jayega.</p>
          <button className="cta ghost" onClick={() => setSent(false)}>Ek aur bhejo</button>
        </div>
      ) : (
        <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <div><label htmlFor="n">Naam</label><input id="n" required placeholder="Apna naam" autoComplete="name" /></div>
          <div><label htmlFor="w">WhatsApp number</label><input id="w" required inputMode="tel" placeholder="98XXXXXXXX" autoComplete="tel" /></div>
          <div style={{ position: 'relative' }}>
            <label>Khushboo chuno</label>
            <button type="button" className="chip" style={{ width: '100%', marginTop: 8, padding: '15px 16px', borderRadius: 14, textAlign: 'left', display: 'flex', justifyContent: 'space-between' }}
              onClick={() => setOpen(!open)} aria-haspopup="listbox" aria-expanded={open}>
              {fragrance}<span aria-hidden>▾</span>
            </button>
            {open && (
              <div role="listbox" style={{ position: 'absolute', insetInline: 0, top: 'calc(100% + 8px)', background: '#171310', border: '1px solid rgba(201,162,75,.4)', borderRadius: 14, overflow: 'hidden', zIndex: 5 }}>
                {['Amber Oud', 'Gulab Noir', 'Emerald Vetiver'].map((f) => (
                  <button type="button" key={f} role="option" aria-selected={f === fragrance}
                    style={{ display: 'block', width: '100%', textAlign: 'left', padding: '14px 16px', background: f === fragrance ? 'rgba(201,162,75,.18)' : 'transparent' }}
                    onClick={() => { setFragrance(f); setOpen(false); }}>{f}</button>
                ))}
              </div>
            )}
          </div>
          <div><label htmlFor="m">Sandesh</label><textarea id="m" rows={4} placeholder="Kuch khaas likhna hai to yahan likho" /></div>
          <button className="cta" type="submit" style={{ justifyContent: 'center' }}>Bhejo</button>
        </form>
      )}
    </main>
  );
}
