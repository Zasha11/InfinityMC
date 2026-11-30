import { Plus } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { money, type Product } from "@/lib/store-data";

interface ProductCardProps {
  product: Product;
  onAdd: (id: string, name: string) => void;
}

export function ProductCard({
  product,
  onAdd,
}: ProductCardProps) {
  return (
    <article>
      <Link href={`/store/${product.id}`} className="group block no-underline">
        <div className={`relative aspect-square overflow-hidden ${product.color}`}>
          <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="(max-width: 380px) 100vw, (max-width: 1000px) 50vw, (max-width: 1440px) 25vw, 320px" className="object-cover transition-transform duration-300 group-hover:scale-105" />
          {product.badge && (
            <span className="absolute top-3.5 left-3.5 border border-(--brand-gold-border) bg-(--brand-gold-soft) px-2.5 py-1.5 text-[11px] text-gold-dark">{product.badge}</span>
          )}
        </div>
        <div className="mt-4.5 flex flex-wrap items-baseline justify-between gap-2 [&_h3]:text-base [&_h3]:font-medium [&_span]:text-sm">
          <h3>{product.name}</h3>
          <span>{product.price === null ? "Price coming soon" : money(product.price)}</span>
        </div>
        <p className="mt-2 text-sm text-[#78685c]">{product.detail}</p>
      </Link>
      <button
        className="mt-4.5 flex w-full cursor-pointer items-center justify-between border-0 border-t border-[#e9e0d5] bg-transparent py-3 text-sm hover:text-[#76532e] disabled:cursor-not-allowed disabled:opacity-50"
        type="button"
        disabled={product.price === null}
        onClick={() => onAdd(product.id, product.name)}
      >
        {product.price === null ? "Coming soon" : "Add to bag"} <Plus size={16} aria-hidden="true" />
      </button>
    </article>
  );
}
