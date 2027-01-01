const NOTES = [
  ['Oud', 'Gehra, garam, purana darakht. Khushboo ki neev.'],
  ['Gulab', 'Subah ki pehli pankhudi, naram aur saaf.'],
  ['Kesar', 'Sunehri garmi, mehenga aur shaant.'],
  ['Amber', 'Shaam ki roshni, band boond me qaid.'],
  ['Vetiver', 'Haryali aur mitti ki thandi taazgi.'],
  ['Musk', 'Aakhri naram parat, jo der tak rehti hai.'],
];
export default function Notes() {
  return (
    <main className="page">
      <p className="kicker">Notes</p>
      <h1 className="h-mid">12 khushboo notes,<br />ek kahani</h1>
      <p className="lead">Upar wale notes, beech wale notes, aur neeche wale notes — teeno parat mil kar ek khushboo banti hai.</p>
      <div className="grid2">
        {NOTES.map(([t, d]) => (
          <div className="tile" key={t}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#e8c97a" strokeWidth="1.4" style={{ marginBottom: 14 }}>
              <path d="M12 21c-5-3-8-7-8-12 3 0 6 1 8 3 2-2 5-3 8-3 0 5-3 9-8 12z" /><path d="M12 21V9" />
            </svg>
            <h3>{t}</h3><p>{d}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
