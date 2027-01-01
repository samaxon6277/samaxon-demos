"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { PRODUCTS, type Product } from "@/lib/data";

export type BagItem = { slug: string; size: string; qty: number };
type StoreCtx = {
  bag: BagItem[]; wishlist: string[];
  addToBag: (slug: string, size: string, qty?: number) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  removeFromBag: (slug: string, size: string) => void;
  clearBag: () => void;
  toggleWish: (slug: string) => void;
  bagCount: number; bagTotal: number;
  drawer: "bag" | "wish" | null;
  setDrawer: (d: "bag" | "wish" | null) => void;
  toast: string; showToast: (m: string) => void;
};

const Ctx = createContext<StoreCtx | null>(null);
export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("store missing");
  return c;
};
export const productOf = (slug: string): Product => PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

export default function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [drawer, setDrawer] = useState<"bag" | "wish" | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    try {
      const b = localStorage.getItem("aureya-bag");
      const w = localStorage.getItem("aureya-wish");
      if (b) setBag(JSON.parse(b));
      if (w) setWishlist(JSON.parse(w));
    } catch { /* demo storage optional */ }
  }, []);
  useEffect(() => { try { localStorage.setItem("aureya-bag", JSON.stringify(bag)); } catch {} }, [bag]);
  useEffect(() => { try { localStorage.setItem("aureya-wish", JSON.stringify(wishlist)); } catch {} }, [wishlist]);

  const showToast = useCallback((m: string) => {
    setToast(m);
    window.setTimeout(() => setToast(""), 2600);
  }, []);

  const addToBag = useCallback((slug: string, size: string, qty = 1) => {
    setBag((prev) => {
      const ex = prev.find((i) => i.slug === slug && i.size === size);
      if (ex) return prev.map((i) => (i === ex ? { ...i, qty: i.qty + qty } : i));
      return [...prev, { slug, size, qty }];
    });
    showToast(`${productOf(slug).name} added to your bag`);
  }, [showToast]);

  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setBag((prev) => qty <= 0
      ? prev.filter((i) => !(i.slug === slug && i.size === size))
      : prev.map((i) => (i.slug === slug && i.size === size ? { ...i, qty } : i)));
  }, []);
  const removeFromBag = useCallback((slug: string, size: string) => {
    setBag((prev) => prev.filter((i) => !(i.slug === slug && i.size === size)));
  }, []);
  const clearBag = useCallback(() => setBag([]), []);
  const toggleWish = useCallback((slug: string) => {
    setWishlist((prev) => {
      const has = prev.includes(slug);
      showToast(has ? "Removed from wishlist" : `${productOf(slug).name} saved to wishlist`);
      return has ? prev.filter((s) => s !== slug) : [...prev, slug];
    });
  }, [showToast]);

  const value = useMemo<StoreCtx>(() => ({
    bag, wishlist, addToBag, setQty, removeFromBag, clearBag, toggleWish,
    bagCount: bag.reduce((a, i) => a + i.qty, 0),
    bagTotal: bag.reduce((a, i) => a + productOf(i.slug).price * i.qty, 0),
    drawer, setDrawer, toast, showToast,
  }), [bag, wishlist, addToBag, setQty, removeFromBag, clearBag, toggleWish, drawer, toast, showToast]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
