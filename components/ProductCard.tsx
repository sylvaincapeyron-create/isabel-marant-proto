import Link from "next/link";
import { Placeholder } from "./Placeholder";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/produit/${product.slug}`} className="card">
      <Placeholder label={product.isNew ? "Nouveau" : undefined} />
      <div className="card__info">
        <span>{product.name}</span>
        <span>{formatPrice(product.price)}</span>
      </div>
    </Link>
  );
}
