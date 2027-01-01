export type GarmentId='gown'|'blazer'|'dress';
export type PatternId='plain'|'dots'|'stripes'|'diamond'|'floral'|'brocade';
export const GARMENTS:{id:GarmentId;name:string;sub:string;base:number;days:string}[]=[
 {id:'gown',name:'Noir Evening Gown',sub:'Floor-length couture silhouette',base:48000,days:'18–24 days'},
 {id:'blazer',name:'Atelier Blazer',sub:'Tailored single-breast, satin lapel',base:26000,days:'10–14 days'},
 {id:'dress',name:'Violet Cocktail Dress',sub:'Sculpted bodice, flowing skirt',base:32000,days:'12–16 days'},
];
export const COLORS=[
 {id:'violet',name:'Royal Violet',hex:'#4c1d95'},{id:'noir',name:'Noir Black',hex:'#17121f'},
 {id:'champagne',name:'Champagne',hex:'#d9b98a'},{id:'ivory',name:'Ivory Silk',hex:'#efe6d8'},
 {id:'crimson',name:'Crimson',hex:'#9f1239'},{id:'emerald',name:'Emerald',hex:'#047857'},
 {id:'sapphire',name:'Sapphire',hex:'#1d4ed8'},{id:'rose',name:'Rose Blush',hex:'#e7a6b7'},
 {id:'gold',name:'Antique Gold',hex:'#b8862f'},{id:'teal',name:'Deep Teal',hex:'#0f766e'},
];
export const PATTERNS:{id:PatternId;name:string;add:number}[]=[
 {id:'plain',name:'Plain Silk',add:0},{id:'dots',name:'Pearl Dots',add:1800},
 {id:'stripes',name:'Fine Stripes',add:1500},{id:'diamond',name:'Diamond Jacquard',add:3200},
 {id:'floral',name:'Floral Weave',add:3600},{id:'brocade',name:'Royal Brocade',add:4500},
];
export const ACCESSORIES=[
 {id:'belt',name:'Gold Waist Belt',add:2400},{id:'brooch',name:'Crystal Brooch',add:1900},
 {id:'pearl',name:'Pearl Neckline Trim',add:2700},
];
export const FABRICS=[
 {id:'silk',name:'Mulberry Silk',desc:'Liquid drape, soft natural sheen. The house signature for evening gowns.',gsm:'19 momme',mult:1.25,pattern:'plain' as PatternId,grad:'linear-gradient(135deg,#7c3aed,#2e1065 55%,#d4af6a)'},
 {id:'velvet',name:'Cotton Velvet',desc:'Deep pile that drinks light and returns it as a violet glow.',gsm:'320 GSM',mult:1.35,pattern:'plain' as PatternId,grad:'linear-gradient(135deg,#3b0764,#12061f 60%,#6d28d9)'},
 {id:'brocade',name:'Royal Brocade',desc:'Raised woven motifs, gold thread worked into the cloth itself.',gsm:'280 GSM',mult:1.5,pattern:'brocade' as PatternId,grad:'repeating-linear-gradient(45deg,#92400e 0 14px,#451a03 14px 28px)'},
 {id:'chiffon',name:'Silk Chiffon',desc:'Feather-light layers that float a half-second behind every step.',gsm:'8 momme',mult:1.15,pattern:'dots' as PatternId,grad:'radial-gradient(circle at 30% 30%,#e7a6b7,#9f1239 70%)'},
 {id:'jacquard',name:'Diamond Jacquard',desc:'Geometric weave with a quiet, architectural rhythm.',gsm:'240 GSM',mult:1.3,pattern:'diamond' as PatternId,grad:'repeating-linear-gradient(135deg,#1e3a8a 0 16px,#0b1226 16px 32px)'},
 {id:'satin',name:'Duchess Satin',desc:'Firm, sculptural satin that holds a silhouette like architecture.',gsm:'300 GSM',mult:1.4,pattern:'stripes' as PatternId,grad:'linear-gradient(120deg,#efe6d8,#b8862f 55%,#fff7e6)'},
];
export const COLLECTIONS=[
 {name:'Midnight Violet',garment:'gown' as GarmentId,color:'violet',pattern:'brocade' as PatternId,price:62400,note:'Brocade gown, gold belt',grad:'linear-gradient(160deg,#4c1d95,#0b0614 70%)'},
 {name:'Champagne Hour',garment:'dress' as GarmentId,color:'champagne',pattern:'dots' as PatternId,price:39800,note:'Pearl-dot cocktail dress',grad:'linear-gradient(160deg,#d9b98a,#6b4e1e 75%)'},
 {name:'Noir Tailoring',garment:'blazer' as GarmentId,color:'noir',pattern:'plain' as PatternId,price:32500,note:'Matte black blazer, satin lapel',grad:'linear-gradient(160deg,#3f3f46,#09090b 75%)'},
 {name:'Emerald Court',garment:'gown' as GarmentId,color:'emerald',pattern:'floral' as PatternId,price:58900,note:'Floral-weave emerald gown',grad:'linear-gradient(160deg,#047857,#022c22 75%)'},
 {name:'Crimson Vow',garment:'dress' as GarmentId,color:'crimson',pattern:'diamond' as PatternId,price:44100,note:'Jacquard crimson dress',grad:'linear-gradient(160deg,#9f1239,#2a0512 75%)'},
 {name:'Sapphire Line',garment:'blazer' as GarmentId,color:'sapphire',pattern:'stripes' as PatternId,price:34900,note:'Striped sapphire blazer',grad:'linear-gradient(160deg,#1d4ed8,#0a1638 75%)'},
];
export const inr=(n:number)=>'₹'+n.toLocaleString('en-IN');
export function estimate(g:GarmentId,fabricMult:number,pattern:PatternId,acc:string[]){
 const base=GARMENTS.find(x=>x.id===g)!.base;
 const pat=PATTERNS.find(x=>x.id===pattern)!.add;
 const a=ACCESSORIES.filter(x=>acc.includes(x.id)).reduce((s,x)=>s+x.add,0);
 return Math.round((base*fabricMult+pat+a)/100)*100;
}
