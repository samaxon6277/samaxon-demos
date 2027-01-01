"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { inr, lockScroll } from "@/lib/film";
import { productOf, useStore } from "./Store";
import ProductArt from "./ProductArt";

const LINKS = [
  { href: "/", num: "01", label: "Home", sub: "The film" },
  { href: "/collections", num: "02", label: "Collections", sub: "Bridal · Signature · Everyday" },
  { href: "/shop", num: "03", label: "Shop", sub: "Every piece, filtered your way" },
  { href: "/atelier", num: "04", label: "Atelier", sub: "Where hands make light" },
  { href: "/care", num: "05", label: "Care & Certification", sub: "Keep it brilliant" },
  { href: "/appointment", num: "06", label: "Appointment", sub: "A private viewing" },
];

export function GemMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <polygon points="6,14 14,6 26,6 34,14 20,34" fill="none" stroke="#b08d4f" strokeWidth="2.2" strokeLinejoin="round" />
      <polyline points="6,14 34,14 20,34 14,6 20,14 26,6" fill="none" stroke="#d9b878" strokeWidth="1.7" strokeLinejoin="round" />
    </svg>
  );
}

const BagIcon = () => (
  <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 12.2a1.8 1.8 0 0 1-1.8 1.6H8a1.8 1.8 0 0 1-1.8-1.6L5 8Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
);
const HeartIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 6.4a4.6 4.6 0 0 1 8.5 2.9c0 6.1-8.5 11.2-8.5 11.2Z" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
);

export function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { bagCount, wishlist, setDrawer } = useStore();

  useEffect(() => { setOpen(false); setHidden(false); }, [pathname]);
  useEffect(() => {
    let last = window.scrollY, acc = 0, raf = 0;
    const on = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0;
      const y = window.scrollY; const d = y - last; last = y;
      setScrolled(y > 80);
      if (y < 140) { setHidden(false); acc = 0; return; }
      acc += d;
      if (acc > 26) { setHidden(true); acc = 0; }
      else if (acc < -18) { setHidden(false); acc = 0; }
    }); };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); lockScroll(false); };
  }, [open]);

  return (
    <>
      <header className={`nav${scrolled ? " scrolled" : ""}${hidden && !open ? " nav-hidden" : ""}`}>
        <Link href="/" className="brand" aria-label="AUREYA home">
          <GemMark />
          <span>AUREYA<small>LUXURY JEWELLERY · DEMO</small></span>
        </Link>
        <div className="nav-actions">
          <button className="icon-btn" aria-label={`Open wishlist, ${wishlist.length} saved`} onClick={() => setDrawer("wish")}>
            <HeartIcon />{wishlist.length > 0 && <b>{wishlist.length}</b>}
          </button>
          <button className="icon-btn" aria-label={`Open bag, ${bagCount} items`} onClick={() => setDrawer("bag")}>
            <BagIcon />{bagCount > 0 && <b>{bagCount}</b>}
          </button>
          <button className="menu-btn" onClick={() => setOpen(!open)} aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}>
            <span>{open ? "CLOSE" : "MENU"}</span>
            <span className={`burger${open ? " open" : ""}`} aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </header>

      <div className={`drawer${open ? " open" : ""}`} aria-hidden={!open}>
        <div className="drawer-scrim" onClick={() => setOpen(false)} />
        <nav className="drawer-panel" aria-label="Main menu">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} tabIndex={open ? 0 : -1}
              className={`drawer-link${pathname === l.href ? " active" : ""}`}>
              <span className="num">{l.num}</span>
              <span className="lbl">{l.label}</span>
              <span className="sub">{l.sub}</span>
            </Link>
          ))}
          <div className="drawer-foot">
            AUREYA is a <b>demo jewellery house</b> — every price, stone and story
            here is sample content, built to show the craft.
          </div>
        </nav>
      </div>
    </>
  );
}

export function BagDrawer() {
  const { bag, wishlist, drawer, setDrawer, setQty, removeFromBag, clearBag, toggleWish, addToBag, bagTotal } = useStore();
  const [ordered, setOrdered] = useState("");
  const open = drawer !== null;

  useEffect(() => {
    lockScroll(open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(null);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); lockScroll(false); };
  }, [open, setDrawer]);
  useEffect(() => { if (open) setOrdered(""); }, [open]);

  return (
    <div className={`bag-drawer${open ? " open" : ""}`} aria-hidden={!open}>
      <div className="drawer-scrim" onClick={() => setDrawer(null)} />
      <aside className="bag-panel" aria-label={drawer === "wish" ? "Wishlist" : "Shopping bag"}>
        <div className="bag-head">
          <div className="bag-tabs" role="tablist" aria-label="Bag and wishlist">
            <button role="tab" aria-selected={drawer === "bag"} className={drawer === "bag" ? "on" : ""} onClick={() => setDrawer("bag")}>
              Bag{bag.length ? ` (${bag.length})` : ""}
            </button>
            <button role="tab" aria-selected={drawer === "wish"} className={drawer === "wish" ? "on" : ""} onClick={() => setDrawer("wish")}>
              Wishlist{wishlist.length ? ` (${wishlist.length})` : ""}
            </button>
          </div>
          <button className="icon-btn plain" aria-label="Close panel" onClick={() => setDrawer(null)}>
            <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
          </button>
        </div>

        <div className="bag-scroll">
          {ordered ? (
            <div className="bag-empty">
              <GemMark size={46} />
              <h3>Order placed — demo</h3>
              <p>Reference <b>{ordered}</b>. This is a demo checkout; no payment was taken and nothing will be shipped.</p>
              <button className="btn gold" onClick={() => setDrawer(null)}>Continue browsing</button>
            </div>
          ) : drawer === "wish" ? (
            wishlist.length === 0 ? (
              <div className="bag-empty">
                <HeartIcon />
                <h3>Nothing saved yet</h3>
                <p>Tap the heart on any piece and it will wait for you here.</p>
                <Link href="/shop" className="btn gold" onClick={() => setDrawer(null)}>Explore the shop</Link>
              </div>
            ) : wishlist.map((slug) => {
              const p = productOf(slug);
              return (
                <div className="bag-item" key={slug}>
                  <Link href={`/product/${slug}`} className="bag-thumb" onClick={() => setDrawer(null)}><ProductArt product={p} /></Link>
                  <div className="bag-info">
                    <Link href={`/product/${slug}`} onClick={() => setDrawer(null)}>{p.name}</Link>
                    <small>{p.metal} · {p.stone} · demo price</small>
                    <span className="bag-price">{inr(p.price)}</span>
                    <div className="bag-row">
                      <button className="mini-btn" onClick={() => addToBag(slug, p.sizes[Math.min(1, p.sizes.length - 1)])}>Add to bag</button>
                      <button className="mini-btn ghost" onClick={() => toggleWish(slug)}>Remove</button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : bag.length === 0 ? (
            <div className="bag-empty">
              <BagIcon />
              <h3>Your bag is empty</h3>
              <p>Beautiful things take a moment to choose. Start with the collections.</p>
              <Link href="/collections" className="btn gold" onClick={() => setDrawer(null)}>View collections</Link>
            </div>
          ) : (
            <>
              {bag.map((item) => {
                const p = productOf(item.slug);
                return (
                  <div className="bag-item" key={`${item.slug}-${item.size}`}>
                    <Link href={`/product/${item.slug}`} className="bag-thumb" onClick={() => setDrawer(null)}><ProductArt product={p} /></Link>
                    <div className="bag-info">
                      <Link href={`/product/${item.slug}`} onClick={() => setDrawer(null)}>{p.name}</Link>
                      <small>Size {item.size} · {p.metal} · demo price</small>
                      <span className="bag-price">{inr(p.price * item.qty)}</span>
                      <div className="bag-row">
                        <span className="qty" aria-label={`Quantity for ${p.name}`}>
                          <button aria-label="Decrease quantity" onClick={() => setQty(item.slug, item.size, item.qty - 1)}>−</button>
                          <b>{item.qty}</b>
                          <button aria-label="Increase quantity" onClick={() => setQty(item.slug, item.size, item.qty + 1)}>+</button>
                        </span>
                        <button className="mini-btn ghost" onClick={() => removeFromBag(item.slug, item.size)}>Remove</button>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="bag-total">
                <span>Subtotal (demo)</span><b>{inr(bagTotal)}</b>
              </div>
              <p className="bag-note">Demo checkout — insured delivery, certification and taxes would be confirmed by the house before any real order.</p>
              <button className="btn gold wide" onClick={() => {
                setOrdered("AUR-" + Math.random().toString(36).slice(2, 8).toUpperCase());
                clearBag();
              }}>Place demo order</button>
            </>
          )}
        </div>
      </aside>
    </div>
  );
}

export function Toast() {
  const { toast } = useStore();
  return <div className={`toast${toast ? " show" : ""}`} role="status" aria-live="polite">{toast}</div>;
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <GemMark size={38} />
          <div>
            <b>AUREYA</b>
            <span>Luxury jewellery — demo house. All prices, stones, figures and contact details are sample content.</span>
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer">
          {LINKS.slice(1).map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
        </nav>
        <div className="footer-contact">
          <span>Demo atelier · placeholder address</span>
          <span>hello@example.com · +91 00000 00000 (placeholder)</span>
        </div>
      </div>
      <div className="footer-base">
        <span>© 2027 AUREYA (demo). No real orders are taken on this site.</span>
        <a className="crafted" href="https://samaxon.site" target="_blank" rel="noreferrer">
          Crafted by SamaXon Digital Solutions
          <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19L19 5m0 0h-8m8 0v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </div>
    </footer>
  );
}
