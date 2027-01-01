const BARS = [
  { year: "1957", n: 1, label: "000.000.001" },
  { year: "1970", n: 12480, label: "000.012.480" },
  { year: "1990", n: 184300, label: "000.184.300" },
  { year: "2009", n: 1240000, label: "001.240.000" },
  { year: "2025", n: 14820000, label: "014.820.000" },
  { year: "2049", n: 123001210, label: "123.001.210" },
];
const max = Math.log10(BARS[BARS.length - 1].n);

export default function DataPage() {
  return (
    <div className="page">
      <p className="kicker">02 — Data</p>
      <h1>The orbit<br /><span>census</span></h1>
      <p className="lede">
        Ninety-two years in six numbers. The curve is the story: every era of spaceflight
        left more behind than the one before, and fragments multiply faster than launches.
      </p>
      <span className="demo-tag">Illustrative demo figures — not live agency data</span>

      <div className="stat-grid">
        <div className="stat"><div className="v">28,000<em> km/h</em></div><p className="l">Typical debris velocity in low Earth orbit</p></div>
        <div className="stat"><div className="v">1<em> cm</em></div><p className="l">Fragment size that can disable a spacecraft</p></div>
        <div className="stat"><div className="v">42,000<em> km/h</em></div><p className="l">Closing speed in a head-on orbital collision</p></div>
        <div className="stat"><div className="v">123.001<em>.210</em></div><p className="l">Demo-projected fragments by 2049, unchanged course</p></div>
      </div>

      <div className="chart" role="img" aria-label="Bar chart of demo debris counts from 1957 to 2049 on a logarithmic scale">
        <h3>Debris objects by era — log scale (demo)</h3>
        {BARS.map((b, i) => (
          <div className="bar-row" key={b.year}>
            <span>{b.year}</span>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: `${Math.max(1.2, (Math.log10(Math.max(1, b.n)) / max) * 100)}%`, animationDelay: `${i * 0.12}s` }} />
            </div>
            <span className="n">{b.label}</span>
          </div>
        ))}
      </div>

      <p className="lede">
        Why logarithmic? On a linear chart, everything before 2025 would be invisible —
        the 2049 bar would stand more than a hundred million times taller than 1957.
        That invisibility is exactly how the problem grew unnoticed.
      </p>
    </div>
  );
}
