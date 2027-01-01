"use client";
import Link from "next/link";
import { use, useState } from "react";
import { PRODUCTS } from "@/lib/data";
import { inr } from "@/lib/film";
import ProductArt from "@/components/ProductArt";
import { ProductCard } from "@/components/ShopGrid";
import { useStore } from "@/components/Store";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = PRODUCTS.find((p) => p.slug === slug);
  const { addToBag, wishlist, toggleWish, setDrawer } = useStore();
  const [size, setSize] = useState<string | null>(null);
  const [qty, setQtyLocal] = useState(1);
  const [sizeError, setSizeError] = useState(false);

  if (!product) {
    return (
      <section className="page-hero">
        <span className="eyebrow">Not found</span>
        <h1>This piece has<br />left the house</h1>
        <p>The link may be old. The collections are still here.</p>
        <Link href="/collections" className="btn gold">View collections</Link>
      </section>
    );
  }

  const wished = wishlist.includes(product.slug);
  const related = PRODUCTS.filter((p) => p.slug !== product.slug && (p.collection === product.collection || p.type === product.type)).slice(0, 4);
  const sizeLabel = product.type === "Ring" ? "Ring size (Indian)" : product.type === "Necklace" ? "Chain length" : product.type === "Bracelet" ? "Bangle size" : "Size";

  const add = (openBag: boolean) => {
    if (!size) { setSizeError(true); return; }
    setSizeError(false);
    addToBag(product.slug, size, qty);
    if (openBag) setDrawer("bag");
  };

  return (
    <>
      <section className="product-page">
        <div className="product-gallery">
          <ProductArt product={product} large />
          <span className="product-tag">{product.collection} collection</span>
          <p className="gallery-note">AI-generated demo photograph of this style of piece — a real house would show the exact piece and its certificate here. (Demo)</p>
        </div>
        <div className="product-detail">
          <span className="eyebrow">{product.collection} · {product.type}</span>
          <h1>{product.name}</h1>
          <p className="detail-blurb">{product.blurb}</p>
          <div className="detail-price">{inr(product.price)} <small>demo price · taxes &amp; delivery confirmed by the house</small></div>

          <dl className="spec-list">
            <div><dt>Metal</dt><dd>{product.metal} (demo)</dd></div>
            <div><dt>Stone</dt><dd>{product.stone} · {product.carat} (demo)</dd></div>
            <div><dt>Certification</dt><dd>Independent lab certificate with every centre stone — sample note for this demo.</dd></div>
            <div><dt>Made to order</dt><dd>12–18 days in the atelier (demo timeline)</dd></div>
          </dl>

          <div className={`size-block${sizeError ? " invalid" : ""}`}>
            <span className="field-label">{sizeLabel}{size ? ` — ${size}` : ""}</span>
            <div className="chip-row" role="radiogroup" aria-label={sizeLabel}>
              {product.sizes.map((s) => (
                <button key={s} role="radio" aria-checked={size === s}
                  className={`chip${size === s ? " on" : ""}`}
                  onClick={() => { setSize(s); setSizeError(false); }}>{s}</button>
              ))}
            </div>
            {sizeError && <p className="field-error">Please choose a size first — we make each piece to fit you.</p>}
            <Link href="/care" className="size-help">Not sure of your size? See the care &amp; sizing guide</Link>
          </div>

          <div className="qty-block">
            <span className="field-label">Quantity</span>
            <span className="qty big" aria-label="Quantity">
              <button aria-label="Decrease quantity" onClick={() => setQtyLocal(Math.max(1, qty - 1))}>−</button>
              <b>{qty}</b>
              <button aria-label="Increase quantity" onClick={() => setQtyLocal(Math.min(5, qty + 1))}>+</button>
            </span>
          </div>

          <div className="detail-actions">
            <button className="btn gold" onClick={() => add(true)}>Add to bag</button>
            <button className="btn outline" onClick={() => add(false)}>Add &amp; keep browsing</button>
            <button className={`btn outline wish-toggle${wished ? " on" : ""}`} aria-pressed={wished}
              onClick={() => toggleWish(product.slug)}>
              {wished ? "Saved to wishlist" : "Save to wishlist"}
            </button>
          </div>
          <p className="cert-note">
            Every AUREYA centre stone would arrive with its independent
            certification, a lifetime exchange note and insured delivery.
            On this demo site, no real order or payment is taken.
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section tight">
          <span className="eyebrow">You may also love</span>
          <h2 className="section-title small">From the same light</h2>
          <div className="product-grid">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </>
  );
}
