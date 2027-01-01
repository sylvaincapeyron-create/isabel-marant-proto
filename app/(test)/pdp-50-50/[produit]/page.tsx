import type { Metadata } from "next";
import { ProductPage } from "../ProductPage";
import { products } from "../products";

type Props = { params: Promise<{ produit: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(products).map((produit) => ({ produit }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: products[(await params).produit].name };
}

export default async function Page({ params }: Props) {
  return <ProductPage product={products[(await params).produit]} />;
}
