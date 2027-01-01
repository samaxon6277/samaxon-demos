import type { Metadata } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import './globals.css';
const disp=Fraunces({subsets:['latin'],variable:'--font-disp',weight:['500','600','700']});
const body=Manrope({subsets:['latin'],variable:'--font-body',weight:['400','600','700','800']});
export const metadata:Metadata={title:'Lumara — Innovative Material for a Sustainable Future',description:'Lumara is a concept sustainable material: glassy, feather-light grades for architecture, packaging, mobility and everyday life. Demo figures are illustrative.'};
export default function RootLayout({children}:{children:React.ReactNode}){
 return(<html lang="en" className={`${disp.variable} ${body.variable}`}><body><Nav/><main>{children}</main><Footer/></body></html>);
}
