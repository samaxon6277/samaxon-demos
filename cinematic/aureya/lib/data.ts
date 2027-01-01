export type Product = {
  slug: string; name: string; collection: "Bridal" | "Signature" | "Everyday";
  type: "Ring" | "Necklace" | "Earrings" | "Bracelet";
  metal: "Yellow Gold" | "Rose Gold" | "White Gold" | "Platinum";
  stone: "Diamond" | "Emerald" | "Ruby" | "Sapphire" | "Pearl";
  price: number; carat: string; blurb: string; sizes: string[];
};

const ringSizes = ["10", "12", "14", "16", "18"];
const chainSizes = ["16 in", "18 in", "20 in"];
const oneSize = ["One size"];

export const PRODUCTS: Product[] = [
  { slug: "aurelia-solitaire", name: "Aurelia Solitaire Ring", collection: "Bridal", type: "Ring", metal: "Yellow Gold", stone: "Diamond", price: 184000, carat: "2.40 ct centre", blurb: "The film's hero — a brilliant-cut solitaire raised on a hand-polished champagne-gold band.", sizes: ringSizes },
  { slug: "noor-emerald-ring", name: "Noor Emerald Ring", collection: "Bridal", type: "Ring", metal: "Yellow Gold", stone: "Emerald", price: 142500, carat: "2.10 ct centre", blurb: "A step-cut emerald held in four soft claws, haloed by pavé light.", sizes: ringSizes },
  { slug: "gul-ruby-ring", name: "Gul Ruby Ring", collection: "Signature", type: "Ring", metal: "Rose Gold", stone: "Ruby", price: 118000, carat: "1.95 ct centre", blurb: "An oval ruby the colour of first light, set low for everyday grace.", sizes: ringSizes },
  { slug: "neel-sapphire-ring", name: "Neel Sapphire Ring", collection: "Signature", type: "Ring", metal: "White Gold", stone: "Sapphire", price: 126750, carat: "2.25 ct centre", blurb: "A royal-blue cushion sapphire in cool white gold — quiet, certain, deep.", sizes: ringSizes },
  { slug: "chand-pearl-necklace", name: "Chand Pearl Necklace", collection: "Bridal", type: "Necklace", metal: "Yellow Gold", stone: "Pearl", price: 96500, carat: "9 mm pearls", blurb: "South-sea pearls knotted by hand on silk, finished with a gold moon clasp.", sizes: chainSizes },
  { slug: "zoya-diamond-pendant", name: "Zoya Diamond Pendant", collection: "Everyday", type: "Necklace", metal: "Rose Gold", stone: "Diamond", price: 58750, carat: "0.50 ct pendant", blurb: "One solitaire on a whisper-fine chain — the piece you never take off.", sizes: chainSizes },
  { slug: "meher-emerald-necklace", name: "Meher Emerald Necklace", collection: "Signature", type: "Necklace", metal: "Yellow Gold", stone: "Emerald", price: 154000, carat: "3.20 ct total", blurb: "Graduated emeralds falling like monsoon drops on a gold river.", sizes: chainSizes },
  { slug: "sitare-earrings", name: "Sitare Diamond Earrings", collection: "Bridal", type: "Earrings", metal: "Platinum", stone: "Diamond", price: 132000, carat: "1.60 ct pair", blurb: "Two brilliant stars in platinum, cut to catch candlelight first.", sizes: oneSize },
  { slug: "resham-ruby-earrings", name: "Resham Ruby Earrings", collection: "Signature", type: "Earrings", metal: "Yellow Gold", stone: "Ruby", price: 84500, carat: "2.30 ct pair", blurb: "Ruby drops that move like silk when you turn your head.", sizes: oneSize },
  { slug: "subah-sapphire-earrings", name: "Subah Sapphire Studs", collection: "Everyday", type: "Earrings", metal: "White Gold", stone: "Sapphire", price: 49250, carat: "0.90 ct pair", blurb: "Morning-blue studs for every day that deserves a little ceremony.", sizes: oneSize },
  { slug: "kangan-diamond-bracelet", name: "Kangan Diamond Bracelet", collection: "Bridal", type: "Bracelet", metal: "Yellow Gold", stone: "Diamond", price: 210000, carat: "4.10 ct total", blurb: "A river of diamonds in a hand-hinged gold kangan (bangle), made to be inherited.", sizes: ["2.4", "2.6", "2.8"] },
  { slug: "halki-pearl-bracelet", name: "Halki Pearl Bracelet", collection: "Everyday", type: "Bracelet", metal: "Rose Gold", stone: "Pearl", price: 38500, carat: "7 mm pearls", blurb: "A light strand of pearls with a single rose-gold charm.", sizes: ["2.4", "2.6", "2.8"] },
];

export const COLLECTIONS = [
  { name: "Bridal" as const, line: "For the day everything changes", copy: "Solitaires, kangan bangles and pearl strands made to be worn once — and remembered forever. (Demo collection)" },
  { name: "Signature" as const, line: "The house hand, unmistakable", copy: "Emerald, ruby and sapphire in AUREYA's soft-claw setting — colour, held gently. (Demo collection)" },
  { name: "Everyday" as const, line: "Ceremony, daily", copy: "Fine chains, studs and pendants that live with you, not in a locker. (Demo collection)" },
];

export const STONE_COLORS: Record<Product["stone"], string> = {
  Diamond: "#dbe7f7", Emerald: "#0e9f6e", Ruby: "#d81b3a", Sapphire: "#2456d6", Pearl: "#f3e9d7",
};
export const METAL_COLORS: Record<Product["metal"], string> = {
  "Yellow Gold": "#c9a45c", "Rose Gold": "#d99a82", "White Gold": "#cfd2d6", Platinum: "#b9bec7",
};
