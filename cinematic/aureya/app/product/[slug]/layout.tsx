import { PRODUCTS } from "@/lib/data";
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}
export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
