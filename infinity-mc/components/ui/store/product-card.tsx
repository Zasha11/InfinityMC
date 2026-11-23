import { Plus } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { money, type Product } from "@/app/pages/store/store-data";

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
        <div className={`relative min-h-65 overflow-hidden max-sm:min-h-50 ${product.color}`}>
          <Image src={product.images[0].src} alt={product.images[0].alt} fill sizes="(max-width: 1000px) 50vw, 25vw" className="object-cover transition-transform duration-300 group-hover:scale-105" />
          {product.badge && (
            <span className="absolute top-3.5 left-3.5 border border-(--brand-gold-border) bg-(--brand-gold-soft) px-2.5 py-1.5 text-[11px] text-gold-dark">{product.badge}</span>
          )}
        </div>
        <div className="mt-4.5 flex flex-wrap items-baseline justify-between gap-2 [&_h3]:text-base [&_h3]:font-medium [&_span]:text-sm">
          <h3>{product.name}</h3>
          <span>{money(product.price)}</span>
        </div>
        <p className="mt-2 text-sm text-[#78685c]">{product.detail}</p>
      </Link>
      <button
        className="mt-4.5 flex w-full cursor-pointer items-center justify-between border-0 border-t border-[#e9e0d5] bg-transparent py-3 text-sm hover:text-[#76532e]"
        type="button"
        onClick={() => onAdd(product.id, product.name)}
      >
        Add to bag <Plus size={16} aria-hidden="true" />
      </button>
    </article>
  );
}
