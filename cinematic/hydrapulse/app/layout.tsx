import type { Metadata } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import { BagDrawer, Footer, Nav } from '@/components/Chrome';
import { Store } from '@/components/store';
import './globals.css';
const disp=Fraunces({subsets:['latin'],variable:'--font-disp',weight:['500','600','700'],style:['normal','italic']});
const body=Manrope({subsets:['latin'],variable:'--font-body',weight:['400','600','700','800']});
export const metadata:Metadata={title:'HydraPulse — Because You Deserve Better Hydration',description:'HydraPulse Smart Bottle Pro concept demo: a cinematic 3D smart bottle with live temperature label, purity sensing and exploded layers. Demo price $69, figures illustrative.'};
export default function RootLayout({children}:{children:React.ReactNode}){
 return(<html lang="en" className={`${disp.variable} ${body.variable}`}><body>
  <Store><Nav/><main>{children}</main><Footer/><BagDrawer/></Store>
 </body></html>);
}
