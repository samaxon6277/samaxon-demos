"use client";
import type { Product } from "@/lib/data";

/* AI-generated jewellery photographs by piece type — no code-drawn jewellery. */
const IMG: Record<Product["type"], string> = {
  Ring: "/ring.webp",
  Necklace: "/necklace.webp",
  Earrings: "/earrings.webp",
  Bracelet: "/bridal.webp",
};
const POS = ["50% 32%", "50% 20%", "42% 40%", "58% 28%", "50% 48%"];

export default function ProductArt({ product, large = false }: { product: Product; large?: boolean }) {
  const seed = product.slug.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  return (
    <img src={IMG[product.type]} alt={`${product.name} — ${product.type.toLowerCase()} photograph`}
      className={`product-art product-photo${large ? " large" : ""}`} loading="lazy"
      style={{ objectPosition: POS[seed % POS.length] }} />
  );
}
