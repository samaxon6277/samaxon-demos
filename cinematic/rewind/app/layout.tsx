import "./globals.css";
import { Archivo, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
const display = Archivo({ subsets: ["latin"], weight: ["700", "800", "900"], variable: "--font-display" });
const body = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-mono" });
export const metadata = { title: "REWIND — Transparent Cassette Player | SamaXon Demo", description: "Cinematic 3D scroll experience for the REWIND transparent cassette player. Demo concept by SamaXon Digital Solutions." };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <Nav />
        <main>{children}</main>
        <footer>
          <div className="big">Rewind<span>.</span><br />Play it loud.</div>
          <div className="footGrid">
            <div>
              <div className="eyebrow" style={{ color: "#ffb37a" }}>Demo concept — not a real store</div>
              <p style={{ maxWidth: 420, lineHeight: 1.6, color: "#cbd8bf" }}>REWIND is a cinematic product demo. Prices shown are demo prices for presentation only.</p>
            </div>
            <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">
              Crafted by SamaXon Digital Solutions
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M9 7h8v8" /></svg>
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
