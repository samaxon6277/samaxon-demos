import type { Metadata } from 'next';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import './globals.css';
import { Header, Footer } from '@/components/Chrome';
import SmoothScroll from '@/components/SmoothScroll';

const serif = Cormorant_Garamond({ subsets:['latin'], weight:['500','600','700'], style:['normal','italic'], variable:'--font-serif', display:'swap' });
const sans = Jost({ subsets:['latin'], weight:['400','500','600','700'], variable:'--font-sans', display:'swap' });

export const metadata: Metadata = {
  title: 'Emerald Aurelia — Luxury Hotel Resort (Demo)',
  description: 'A cinematic luxury hotel & resort demo by SamaXon Digital Solutions — scroll through the grand lobby to a sea-view suite. Rooms, dining, experiences and reserve.',
};

export default function RootLayout({children}:{children:React.ReactNode}){
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll/>
        <Header/>
        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  );
}
