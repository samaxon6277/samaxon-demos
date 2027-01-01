import ShopGrid from "@/components/ShopGrid";

export default function ShopPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">Shop</span>
        <h1>Every piece<br />in the house</h1>
        <p>Rings, necklaces, earrings and bracelets — filter by collection, metal, stone and demo price, then open a piece to choose its size.</p>
      </section>
      <section className="section tight">
        <ShopGrid />
      </section>
    </>
  );
}
