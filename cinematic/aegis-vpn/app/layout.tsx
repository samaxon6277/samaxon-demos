import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { Nav, Footer } from "@/components/Chrome";
import "./globals.css";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "Aegis VPN — Fast. Reliable. Safe. | Cinematic Demo",
  description: "A cinematic concept demo for Aegis VPN: a glowing eclipse shield, a dotted world of servers, and a VPN that simply works. Crafted by SamaXon Digital Solutions.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <head>
        <link rel="preload" as="image" href="/earth-texture.webp" />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
