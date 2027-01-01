"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { PlayerState } from "@/components/Player3D";
const Player3D = dynamic(() => import("@/components/Player3D"), { ssr: false });

const shells = [["Sage Glass", "#cfe0c4"], ["Sunset Orange", "#ffb37a"], ["Charcoal Smoke", "#5a625c"], ["Cream Soda", "#f3e5c8"], ["Violet Haze", "#c9b8e8"]] as const;
const tapes = [["Forest Green", "#4d7c4f"], ["Signal Orange", "#e85d04"], ["Midnight", "#23272e"], ["Bubblegum", "#d96c9e"]] as const;
const tracks = ["Unleash The Beat — 3:42", "Sage Green Summer — 4:05", "Blueprint Heart — 3:18"];

export default function Product() {
  const state = useRef<PlayerState>({ rotate: -0.35, tilt: 0.06, explode: 0, playing: false, shell: shells[0][1], cassette: tapes[0][1], drag: 0 });
  const [playing, setPlaying] = useState(false);
  const [shell, setShell] = useState(0); const [tape, setTape] = useState(0);
  const [track, setTrack] = useState(0); const [vol, setVol] = useState(65);
  const audio = useRef<{ ctx: AudioContext; gain: GainNode; timer: number; step: number; next: number } | null>(null);

  const note = (ctx: AudioContext, dest: AudioNode, freq: number, t: number, dur: number, type: OscillatorType, vol: number) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest); o.start(t); o.stop(t + dur + 0.05);
  };
  const kick = (ctx: AudioContext, dest: AudioNode, t: number) => {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.14);
    g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
    o.connect(g).connect(dest); o.start(t); o.stop(t + 0.25);
  };
  const hat = (ctx: AudioContext, dest: AudioNode, t: number, open: boolean) => {
    const len = ctx.sampleRate * (open ? 0.18 : 0.05);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate); const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buf;
    const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.value = 7000;
    const g = ctx.createGain(); g.gain.value = open ? 0.16 : 0.11;
    src.connect(f).connect(g).connect(dest); src.start(t);
  };
  const schedule = () => {
    const a = audio.current; if (!a) return;
    const spb = 60 / 104 / 2; // 104 BPM eighth notes
    const roots = [110, 87.31, 130.81, 98]; // A F C G
    const chords = [[220, 261.63, 329.63], [174.61, 220, 261.63], [261.63, 329.63, 392], [196, 246.94, 293.66]];
    while (a.next < a.ctx.currentTime + 0.18) {
      const s = a.step, bar = Math.floor(s / 8) % 4, beat = s % 8, t = a.next;
      if (beat % 2 === 0) kick(a.ctx, a.gain, t);
      if (beat === 4) hat(a.ctx, a.gain, t, true); else if (beat % 2 === 1) hat(a.ctx, a.gain, t, false);
      if (beat === 0 || beat === 3 || beat === 6) note(a.ctx, a.gain, roots[bar], t, 0.34, "triangle", 0.34);
      if (beat === 0 || beat === 5) chords[bar].forEach(f => note(a.ctx, a.gain, f, t, 0.9, "sine", 0.07));
      const arp = [0, 1, 2, 1][beat % 4];
      if (beat % 2 === 0) note(a.ctx, a.gain, chords[bar][arp] * 2, t, 0.22, "square", 0.028);
      a.step++; a.next += spb;
    }
  };
  const toggle = async () => {
    if (!audio.current) {
      const ctx = new AudioContext();
      const gain = ctx.createGain(); gain.gain.value = vol / 100 * 0.9; gain.connect(ctx.destination);
      audio.current = { ctx, gain, timer: 0, step: 0, next: 0 };
    }
    const a = audio.current;
    if (playing) {
      window.clearInterval(a.timer); await a.ctx.suspend();
      setPlaying(false); state.current.playing = false;
    } else {
      await a.ctx.resume(); a.next = a.ctx.currentTime + 0.06; a.step = 0;
      schedule(); a.timer = window.setInterval(schedule, 60);
      setPlaying(true); state.current.playing = true;
    }
  };
  useEffect(() => { if (audio.current) audio.current.gain.gain.value = vol / 100 * 0.9; }, [vol]);
  useEffect(() => () => { if (audio.current) { window.clearInterval(audio.current.timer); audio.current.ctx.close(); } }, []);

  return <div className="page">
    <div className="eyebrow">Product — try it live</div>
    <h1>Press<br /><span>play.</span></h1>
    <p className="lead">This is not a picture of a player — it is the player. Drag it, change its shell, swap the tape, and press play: a real beat, generated live in your browser, reels spinning in time.</p>
    <div className="productGrid">
      <div className="playerPanel">
        <div className="dragBadge" style={{ top: 22 }}>DRAG TO ROTATE ⟲</div>
        <Player3D state={state} />
      </div>
      <div className="controlPanel">
        <div>
          <div className="label">Now playing · Side A</div>
          <h2>{tracks[track].split(" — ")[0]}</h2>
          <div className="track">{tracks[track]} · CHROME 90 · DOLBY NR</div>
        </div>
        <div className="playRow">
          <button className="playBtn" onClick={toggle} aria-label={playing ? "Pause" : "Play"}>
            {playing
              ? <svg viewBox="0 0 24 24"><rect x="6" y="5" width="4.5" height="14" rx="1.5" /><rect x="13.5" y="5" width="4.5" height="14" rx="1.5" /></svg>
              : <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z" /></svg>}
          </button>
          <div className={`eq ${playing ? "playing" : ""}`}>{Array.from({ length: 9 }).map((_, i) => <i key={i} />)}</div>
          <span className="track">{playing ? "PLAYING" : "PAUSED"}</span>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          {tracks.map((t, i) => (
            <button key={t} onClick={() => setTrack(i)} className="btn" style={{ padding: "10px 16px", fontSize: 12, borderColor: i === track ? "#ff5a00" : "#eef2e6", color: i === track ? "#ff8a3d" : "#eef2e6" }}>
              Track {i + 1}
            </button>
          ))}
        </div>
        <div>
          <div className="label" style={{ marginBottom: 12 }}>Shell colour — {shells[shell][0]}</div>
          <div className="swatches">{shells.map(([n, c], i) => (
            <button key={n} aria-label={n} className={`swatch ${i === shell ? "active" : ""}`} onClick={() => { setShell(i); state.current.shell = c; }}><i style={{ background: c }} /></button>
          ))}</div>
        </div>
        <div>
          <div className="label" style={{ marginBottom: 12 }}>Cassette colour — {tapes[tape][0]}</div>
          <div className="swatches">{tapes.map(([n, c], i) => (
            <button key={n} aria-label={n} className={`swatch ${i === tape ? "active" : ""}`} onClick={() => { setTape(i); state.current.cassette = c; }}><i style={{ background: c }} /></button>
          ))}</div>
        </div>
        <div>
          <div className="label" style={{ marginBottom: 12 }}>Volume — {vol}%</div>
          <input type="range" min={0} max={100} value={vol} aria-label="Volume"
            style={{ ["--fill" as any]: `${vol}%` }} onChange={e => setVol(Number(e.target.value))} />
        </div>
        <Link href="/buy" className="btn orange" style={{ justifyContent: "center" }}>Buy Rewind — demo ₹7,999</Link>
      </div>
    </div>
  </div>;
}
