import Link from "next/link";
import { ArchMark } from "./Nav";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="brand" style={{ marginBottom: 20 }}>
            <ArchMark />
            <span>
              EMBERGRID
              <small>ARCHITECTURE &amp; DESIGN STUDIO</small>
            </span>
          </div>
          <h3>
            Spaces that hold
            <br />
            the <span>evening light.</span>
          </h3>
        </div>
        <nav aria-label="Footer">
          <Link href="/">Home</Link>
          <Link href="/work">Work</Link>
          <Link href="/studio">Studio</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
      <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">
        <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2l8.5 5v10L12 22l-8.5-5V7Z" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="12" r="2.4" fill="currentColor" />
        </svg>
        Crafted by SamaXon Digital Solutions
      </a>
      <p className="footer-note">
        EmberGrid is a demo architecture studio. All projects, people and numbers shown are
        sample content created for this demonstration.
      </p>
    </footer>
  );
}
