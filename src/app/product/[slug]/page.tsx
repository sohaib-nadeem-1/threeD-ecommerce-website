import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductHighlights, SpecTable } from "@/components/products/ProductDetails";
import { ProductPurchase } from "@/components/products/ProductPurchase";
import { RelatedProducts } from "@/components/products/RelatedProducts";
import { ReviewList } from "@/components/products/ReviewList";
import { getProductBySlug, products } from "@/data/products";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  return product ? { title: product.name, description: product.tagline } : {};
}

export default async function ProductPage({ params }: Props) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();

  return (
    <div key={product.id}>
      <ProductPurchase product={product} />
      <ProductHighlights product={product} />
      <SpecTable product={product} />
      <ReviewList product={product} />
      <RelatedProducts product={product} />
    </div>
  );
}
