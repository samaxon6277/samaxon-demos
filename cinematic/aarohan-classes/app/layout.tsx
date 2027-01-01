import type { Metadata } from 'next';
import './globals.css';
import { Footer, Loader, Nav, SmoothScroll } from '../components/ui';

export const metadata: Metadata = {
  title: 'Aarohan Classes — JEE · NEET · Boards · Foundation (Demo)',
  description: 'Har seedhi, manzil ke kareeb. Cinematic 3D demo website for a coaching institute — JEE, NEET, Boards aur Foundation. Saari jaankari demo sample hai. Crafted by SamaXon Digital Solutions.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hi">
      <body>
        <Loader />
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
