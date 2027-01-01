import type { Metadata } from 'next';
import './globals.css';
import { Footer, Nav, SmoothScroll } from '../components/ui';

export const metadata: Metadata = {
  title: 'Aarohan Classes — JEE · NEET · Boards · Foundation (Demo)',
  description: 'Every step, closer to the goal. A cinematic 3D demo website for a coaching institute — JEE, NEET, Boards and Foundation. All information is demo sample data. Crafted by SamaXon Digital Solutions.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SmoothScroll />
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
