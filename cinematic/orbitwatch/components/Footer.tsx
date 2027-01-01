import Link from "next/link";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <h3>Environmental harm<br /><span>can be stopped.</span></h3>
        <nav aria-label="Footer">
          <Link href="/">The Film</Link>
          <Link href="/data">Data</Link>
          <Link href="/solutions">Solutions</Link>
          <Link href="/join">Join</Link>
        </nav>
      </div>
      <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">
        <svg width="16" height="16" viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="8.5" stroke="#f4f4f2" strokeWidth="2.4" />
          <ellipse cx="24" cy="24" rx="21" ry="8" stroke="#ff2a1e" strokeWidth="2.4" transform="rotate(-24 24 24)" />
        </svg>
        Crafted by SamaXon Digital Solutions
      </a>
      <p className="footer-note">
        OrbitWatch is a concept demo. Figures shown are illustrative demo numbers, not live agency data.
      </p>
    </footer>
  );
}
