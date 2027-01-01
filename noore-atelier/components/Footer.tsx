export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <div className="logo">NOORÉ<small>ATELIER</small></div>
        <p style={{ marginTop: 14, color: 'rgba(243,234,217,.55)', fontSize: 13, lineHeight: 1.7 }}>
          Demo brand — khushboo, jo yaad rahe. Prices demo ke liye hain.
        </p>
      </div>
      <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">
        Crafted by SamaXon Digital Solutions
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M9 7h8v8" /></svg>
      </a>
    </footer>
  );
}
