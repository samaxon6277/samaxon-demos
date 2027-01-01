"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { PRODUCTS, type Product } from "@/lib/data";
import { inr } from "@/lib/film";
import ProductArt from "./ProductArt";
import { useStore } from "./Store";

export function ProductCard({ product }: { product: Product }) {
  const { wishlist, toggleWish, addToBag } = useStore();
  const wished = wishlist.includes(product.slug);
  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}`} className="product-media" aria-label={`View ${product.name}`}>
        <ProductArt product={product} />
        <span className="product-tag">{product.collection}</span>
      </Link>
      <button className={`wish-btn${wished ? " on" : ""}`} aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        aria-pressed={wished} onClick={() => toggleWish(product.slug)}>
        <svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.5 2.9c0 6.1-8.5 11.2-8.5 11.2Z" fill={wished ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
      </button>
      <div className="product-body">
        <h3><Link href={`/product/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.metal} · {product.stone} · {product.carat}</p>
        <div className="product-row">
          <span className="price">{inr(product.price)}<small> demo</small></span>
          <button className="mini-btn" onClick={() => addToBag(product.slug, product.sizes[Math.min(1, product.sizes.length - 1)])}>
            Add to bag
          </button>
        </div>
      </div>
    </article>
  );
}

function CustomSelect({ label, value, options, onChange }: {
  label: string; value: string; options: string[]; onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); window.removeEventListener("keydown", onKey); };
  }, []);
  return (
    <div className="cselect" ref={ref}>
      <span className="cselect-label">{label}</span>
      <button type="button" className="cselect-btn" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span>{value}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className={open ? "flip" : ""}><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <ul className="cselect-list" role="listbox" aria-label={label}>
          {options.map((o) => (
            <li key={o}>
              <button type="button" role="option" aria-selected={o === value} className={o === value ? "on" : ""}
                onClick={() => { onChange(o); setOpen(false); }}>{o}</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const PRICE_BANDS = ["All prices", "Under ₹75,000", "₹75,000 – ₹1,50,000", "Above ₹1,50,000"];
const SORTS = ["Featured", "Price: low to high", "Price: high to low", "Name A–Z"];

export default function ShopGrid({ initialCollection = "All collections" }: { initialCollection?: string }) {
  const [collection, setCollection] = useState(initialCollection);
  const [metal, setMetal] = useState("All metals");
  const [stone, setStone] = useState("All stones");
  const [price, setPrice] = useState(PRICE_BANDS[0]);
  const [sort, setSort] = useState(SORTS[0]);

  useEffect(() => { setCollection(initialCollection); }, [initialCollection]);

  const list = useMemo(() => {
    let out = PRODUCTS.filter((p) =>
      (collection === "All collections" || p.collection === collection) &&
      (metal === "All metals" || p.metal === metal) &&
      (stone === "All stones" || p.stone === stone) &&
      (price === PRICE_BANDS[0] ||
        (price === PRICE_BANDS[1] && p.price < 75000) ||
        (price === PRICE_BANDS[2] && p.price >= 75000 && p.price <= 150000) ||
        (price === PRICE_BANDS[3] && p.price > 150000))
    );
    if (sort === SORTS[1]) out = [...out].sort((a, b) => a.price - b.price);
    if (sort === SORTS[2]) out = [...out].sort((a, b) => b.price - a.price);
    if (sort === SORTS[3]) out = [...out].sort((a, b) => a.name.localeCompare(b.name));
    return out;
  }, [collection, metal, stone, price, sort]);

  const reset = () => {
    setCollection("All collections"); setMetal("All metals"); setStone("All stones");
    setPrice(PRICE_BANDS[0]); setSort(SORTS[0]);
  };
  const filtered = collection !== "All collections" || metal !== "All metals" || stone !== "All stones" || price !== PRICE_BANDS[0];

  return (
    <div>
      <div className="filters" aria-label="Product filters">
        <CustomSelect label="Collection" value={collection} onChange={setCollection}
          options={["All collections", "Bridal", "Signature", "Everyday"]} />
        <CustomSelect label="Metal" value={metal} onChange={setMetal}
          options={["All metals", "Yellow Gold", "Rose Gold", "White Gold", "Platinum"]} />
        <CustomSelect label="Stone" value={stone} onChange={setStone}
          options={["All stones", "Diamond", "Emerald", "Ruby", "Sapphire", "Pearl"]} />
        <CustomSelect label="Price (demo)" value={price} onChange={setPrice} options={PRICE_BANDS} />
        <CustomSelect label="Sort" value={sort} onChange={setSort} options={SORTS} />
      </div>
      <div className="filter-meta">
        <span className="result-count">{list.length} {list.length === 1 ? "piece" : "pieces"}</span>
        {filtered && <button className="mini-btn ghost" onClick={reset}>Clear all filters</button>}
      </div>
      {list.length === 0 ? (
        <div className="empty-state">
          <h3>No piece matches that combination</h3>
          <p>Try a different metal or stone — or clear the filters to see the whole house.</p>
          <button className="btn gold" onClick={reset}>Clear all filters</button>
        </div>
      ) : (
        <div className="product-grid">
          {list.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      )}
    </div>
  );
}
