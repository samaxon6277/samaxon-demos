"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { PlayerState } from "@/components/Player3D";
const Player3D = dynamic(() => import("@/components/Player3D"), { ssr: false });

const colours = [["Sage Glass", "#cfe0c4"], ["Sunset Orange", "#ffb37a"], ["Charcoal Smoke", "#5a625c"], ["Cream Soda", "#f3e5c8"], ["Violet Haze", "#c9b8e8"]] as const;
const PRICE = 7999;

export default function Buy() {
  const state = useRef<PlayerState>({ rotate: -0.4, tilt: 0.08, explode: 0, playing: true, shell: colours[0][1], cassette: "#4d7c4f", drag: 0 });
  const [colour, setColour] = useState(0); const [drop, setDrop] = useState(false);
  const [qty, setQty] = useState(1); const [modal, setModal] = useState(false); const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", city: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const dropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => { if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDrop(false); };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  useEffect(() => {
    document.body.style.overflow = modal ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modal]);

  const submit = () => {
    const er: Record<string, string> = {};
    if (form.name.trim().length < 3) er.name = "Please enter your full name.";
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) er.phone = "Enter a valid 10-digit mobile number.";
    if (form.city.trim().length < 2) er.city = "Please enter your city.";
    setErrors(er);
    if (Object.keys(er).length === 0) setDone(true);
  };
  const total = PRICE * qty;

  return <div className="page">
    <div className="eyebrow">Buy — demo checkout</div>
    <h1>Take the<br /><span>beat home.</span></h1>
    <p className="lead">Demo price <strong>₹7,999</strong> — this is a presentation checkout. No real order, no real payment, just the full premium flow.</p>
    <div className="buyGrid">
      <div className="buyVisual">
        <div className="eyebrow" style={{ color: "#fff" }}>{colours[colour][0]}</div>
        <h2>Buy<br />Now</h2>
        <Player3D state={state} />
      </div>
      <div className="buyForm">
        <div className="field">
          <label>Shell colour</label>
          <div className="dropdown" ref={dropRef}>
            <button type="button" className="dropdownBtn" onClick={() => setDrop(!drop)} aria-haspopup="listbox" aria-expanded={drop}>
              <span style={{ display: "flex", gap: 12, alignItems: "center" }}><i className="dot" style={{ background: colours[colour][1] }} />{colours[colour][0]}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: drop ? "rotate(180deg)" : "none", transition: ".25s" }}><path d="M6 9l6 6 6-6" /></svg>
            </button>
            {drop && <div className="dropdownList" role="listbox">
              {colours.map(([n, c], i) => (
                <button key={n} role="option" aria-selected={i === colour} onClick={() => { setColour(i); state.current.shell = c; setDrop(false); }}>
                  <i className="dot" style={{ background: c }} />{n}{i === colour && <span style={{ marginLeft: "auto", color: "#ff5a00", fontWeight: 900 }}>✓</span>}
                </button>
              ))}
            </div>}
          </div>
        </div>
        <div className="field">
          <label>Quantity</label>
          <div className="qty">
            <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Decrease quantity">−</button>
            <b>{qty}</b>
            <button onClick={() => setQty(Math.min(5, qty + 1))} aria-label="Increase quantity">+</button>
            <span style={{ color: "#5a6655" }}>Max 5 per demo order</span>
          </div>
        </div>
        <div className="field">
          <label>Included</label>
          <p style={{ margin: 0, lineHeight: 1.7 }}>REWIND player · Chrome 90 cassette · USB-C cable · Foam headphones · Blueprint poster · Free demo shipping</p>
        </div>
        <div className="total">
          <div><div className="label" style={{ color: "#5a6655" }}>Total (demo price)</div><b>₹{total.toLocaleString("en-IN")}</b></div>
          <span className="priceTag" style={{ background: "#ffe3d1" }}>Save ₹2,000 demo</span>
        </div>
        <button className="btn orange" style={{ justifyContent: "center", padding: 19 }} onClick={() => { setDone(false); setModal(true); }}>
          Checkout — ₹{total.toLocaleString("en-IN")}
        </button>
      </div>
    </div>

    {modal && <div className="modalBack" onClick={() => setModal(false)}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Checkout" onClick={e => e.stopPropagation()}>
        {!done ? <>
          <div className="eyebrow">Demo checkout</div>
          <h2>Almost yours.</h2>
          <p style={{ lineHeight: 1.6 }}>{qty} × REWIND ({colours[colour][0]}) — <strong>₹{total.toLocaleString("en-IN")}</strong> demo total. No payment will be taken.</p>
          <div style={{ display: "grid", gap: 18, marginTop: 22 }}>
            {([["name", "Full name", "e.g. Aarav Sharma"], ["phone", "Mobile number", "10-digit mobile"], ["city", "City", "e.g. Gurgaon"]] as const).map(([k, label, ph]) => (
              <div className="field" key={k}>
                <label htmlFor={k}>{label}</label>
                <input id={k} placeholder={ph} value={form[k]} inputMode={k === "phone" ? "numeric" : "text"}
                  onChange={e => setForm({ ...form, [k]: e.target.value })} />
                {errors[k] && <span className="error">{errors[k]}</span>}
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 12, marginTop: 28, flexWrap: "wrap" }}>
            <button className="btn orange" onClick={submit} style={{ flex: 1, justifyContent: "center" }}>Place demo order</button>
            <button className="btn" onClick={() => setModal(false)}>Cancel</button>
          </div>
        </> : <>
          <div className="successIcon"><svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" /></svg></div>
          <h2>Order placed.</h2>
          <p style={{ lineHeight: 1.7 }}>Dhanyavaad, {form.name.split(" ")[0]}. Your demo order <strong>RW-DEMO-{String(total).slice(-4)}</strong> for {qty} × REWIND ({colours[colour][0]}) is confirmed for {form.city}. This was a demo — no payment was taken and nothing will be shipped.</p>
          <button className="btn dark" onClick={() => setModal(false)} style={{ marginTop: 18 }}>Back to the beat</button>
        </>}
      </div>
    </div>}
  </div>;
}
