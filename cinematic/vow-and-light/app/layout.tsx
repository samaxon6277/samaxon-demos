import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { Chrome } from "@/components/ui";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], style: ["normal", "italic"], variable: "--font-serif" });
const sans = Jost({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Vow & Light — Wedding Photography Studio (Demo)",
  description: "Cinematic 3D demo website for a wedding photography studio. Sample packages, reviews and numbers are demo-labelled.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body><Chrome>{children}</Chrome></body>
    </html>
  );
}
