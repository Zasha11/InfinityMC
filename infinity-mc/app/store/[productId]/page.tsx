import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products } from "@/app/pages/store/store-data";
import { ProductDetail } from "@/components/ui/store/product-detail";

type Props = { params: Promise<{ productId: string }> };

export function generateStaticParams() {
  return products.map((product) => ({ productId: product.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { productId } = await params;
  const product = products.find((item) => item.id === productId);
  if (!product) notFound();
  return { title: `${product.name} | InfinityMall`, description: product.description };
}

export default async function ProductPage({ params }: Props) {
  const { productId } = await params;
  if (!products.some((product) => product.id === productId)) notFound();
  return <ProductDetail key={productId} productId={productId} />;
}
