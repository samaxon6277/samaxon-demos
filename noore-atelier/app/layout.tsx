import type { Metadata } from 'next';
import './globals.css';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'NOORÉ Atelier — Khushboo, Jo Yaad Rahe',
  description: 'Premium cinematic 3D perfume experience. Scroll karo, bottle ghoomegi, roshni safar karegi.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
