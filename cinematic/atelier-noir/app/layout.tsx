import type {Metadata} from 'next';
import {Playfair_Display,Manrope} from 'next/font/google';
import {Nav,Footer} from '@/components/Chrome';
import './globals.css';
const serif=Playfair_Display({subsets:['latin'],weight:['500','600','700','800'],variable:'--serif'});
const sans=Manrope({subsets:['latin'],weight:['400','500','600','700','800'],variable:'--sans'});
export const metadata:Metadata={title:'Atelier Noir — 3D Fashion Configurator',
 description:'A cinematic 3D couture experience: floating garments, live colour and pattern configuration, made-to-measure estimates.'};
export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="en" className={`${serif.variable} ${sans.variable}`}><body>
  <Nav/><main>{children}</main><Footer/></body></html>;
}
