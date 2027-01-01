"use client";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { COLLECTIONS } from "@/lib/data";
import ShopGrid from "@/components/ShopGrid";
import Reveal from "@/components/Reveal";

function CollectionsInner() {
  const params = useSearchParams();
  const c = params.get("c");
  const initial = COLLECTIONS.some((x) => x.name === c) ? (c as string) : "All collections";
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">Collections</span>
        <h1>Bridal. Signature.<br />Everyday.</h1>
        <p>Three tempers of the same champagne gold. Filter by collection, metal, stone and price — every price here is demo content.</p>
      </section>
      <section className="section tight">
        <div className="collection-cards">
          {COLLECTIONS.map((col, i) => (
            <Reveal key={col.name} delay={i * 110}>
              <div className="collection-card static">
                <span className="cc-num">0{i + 1}</span>
                <h3>{col.name}</h3>
                <p className="cc-line">{col.line}</p>
                <p>{col.copy}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="section tight">
        <Reveal><h2 className="section-title small">Browse the pieces</h2></Reveal>
        <ShopGrid initialCollection={initial} />
      </section>
    </>
  );
}

export default function CollectionsPage() {
  return <Suspense fallback={<section className="page-hero"><h1>Collections</h1></section>}><CollectionsInner /></Suspense>;
}
