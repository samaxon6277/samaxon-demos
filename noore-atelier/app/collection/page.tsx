import Link from 'next/link';
const ITEMS = [
  ['Amber Oud', '₹4,999', 'Oud, amber, kesar — shaam ki garam roshni band boond me.', 'radial-gradient(circle at 35% 30%,#ffd98a,#c97b12 70%)'],
  ['Gulab Noir', '₹5,499', 'Gulab, kesar, halki mithaas — naram lekin yaadgar.', 'radial-gradient(circle at 35% 30%,#ffb3c6,#a12547 70%)'],
  ['Emerald Vetiver', '₹5,999', 'Vetiver, haryali, thandi subah ki taazgi.', 'radial-gradient(circle at 35% 30%,#9fe8c3,#14663f 70%)'],
];
export default function Collection() {
  return (
    <main className="page">
      <p className="kicker">Collection</p>
      <h1 className="h-mid">Teen khushboo,<br />teen mood</h1>
      <p className="lead">Har bottle haath se bhari jati hai, 40 din ka intezaar har boond me. Demo prices hain.</p>
      <div className="cards">
        {ITEMS.map(([t, p, d, bg]) => (
          <article className="card" key={t}>
            <div className="orb" style={{ background: bg }} />
            <h3>{t}</h3><p>{d}</p>
            <div className="row"><b>{p}</b><Link href="/#configurator"><button type="button">Bottle banao</button></Link></div>
          </article>
        ))}
      </div>
    </main>
  );
}
