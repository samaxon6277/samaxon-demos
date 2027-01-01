import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { Nav, BagDrawer, Toast, Footer } from "@/components/Chrome";
import SmoothScroll from "@/components/SmoothScroll";
import StoreProvider from "@/components/Store";
import "./globals.css";

const serif = Playfair_Display({
  subsets: ["latin"], variable: "--font-serif", weight: ["400", "500", "600", "700"],
});
const sans = Inter({
  subsets: ["latin"], variable: "--font-sans", weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AUREYA — Luxury Jewellery (Demo)",
  description:
    "A luxury jewellery house: diamond rings, gold necklaces, earrings and bridal sets in premium photography. Demo site — all prices are sample content.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <StoreProvider>
          <SmoothScroll />
          <Nav />
          <main>{children}</main>
          <Footer />
          <BagDrawer />
          <Toast />
        </StoreProvider>
      </body>
    </html>
  );
}
