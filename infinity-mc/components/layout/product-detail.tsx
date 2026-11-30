"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight, Minus, Plus, ShoppingBag } from "lucide-react";
import { money, products } from "@/lib/store-data";
import { useStore } from "@/components/store/store-shell";

export function ProductDetail({ productId }: { productId: string }) {
  const product = products.find((item) => item.id === productId)!;
  const [selected, setSelected] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [confirmation, setConfirmation] = useState("");
  const { add } = useStore();
  const image = product.images[selected];

  function moveImage(direction: number) {
    setSelected((current) => (current + direction + product.images.length) % product.images.length);
  }

  return (
    <main className="mx-auto max-w-360 px-6 py-8 sm:px-12 sm:py-12">
      <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-3 text-sm text-[#78685c]">
        <Link href="/store" className="hover:underline">Store</Link>
        <span aria-hidden="true">/</span>
        <Link href="/store#collection" className="hover:underline">Collection</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="text-[#38251b]">{product.name}</span>
      </nav>

      <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
        <section aria-label={`${product.name} image gallery`} className="min-w-0">
          <div className={`relative aspect-square overflow-hidden ${product.color}`}>
            <Image key={image.src} src={image.src} alt={image.alt} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" preload={selected === 0} />
            {product.badge && <span className="absolute top-5 left-5 border border-(--brand-gold-border) bg-(--brand-gold-soft) px-3 py-2 text-sm text-gold-dark">{product.badge}</span>}
            <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
              <button type="button" onClick={() => moveImage(-1)} aria-label="Previous product image" className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/95 shadow-sm"><ChevronLeft size={20} /></button>
              <span className="rounded-full bg-white/95 px-4 py-2 text-sm" aria-live="polite">{selected + 1} / {product.images.length}</span>
              <button type="button" onClick={() => moveImage(1)} aria-label="Next product image" className="grid size-11 cursor-pointer place-items-center rounded-full bg-white/95 shadow-sm"><ChevronRight size={20} /></button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {product.images.map((item, index) => (
              <button key={item.src} type="button" aria-label={`View image ${index + 1}: ${item.alt}`} aria-pressed={selected === index} onClick={() => setSelected(index)} className={`relative aspect-square cursor-pointer overflow-hidden border-2 p-1 ${selected === index ? "border-[#980e0d]" : "border-transparent hover:border-[#cbb89e]"}`}>
                <Image src={item.src} alt="" fill sizes="(max-width: 1024px) 30vw, 18vw" className="object-cover" />
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-[#78685c]">{product.photoNote ?? "Sample photography for this concept collection; actual product details may differ."}</p>
        </section>

        <section aria-labelledby="product-title" className="lg:sticky lg:top-8">
          <p className="mb-4 text-sm font-semibold tracking-[0.16em] text-gold-dark">{product.category.toUpperCase()}</p>
          <h1 id="product-title" className="font-[Georgia,serif] text-4xl leading-tight tracking-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-4 text-base text-[#78685c]">{product.detail}</p>
          <p className="mt-6 text-3xl font-medium">{product.price === null ? "Price coming soon" : money(product.price)}</p>
          <p className="mt-7 text-base leading-8 text-[#78685c]">{product.description}</p>
          <ul className="my-7 space-y-3 border-y border-[#e9e0d5] py-6">
            {product.features.map((feature) => <li key={feature} className="flex gap-3 text-base"><Check size={18} className="mt-1 shrink-0 text-gold-dark" aria-hidden="true" />{feature}</li>)}
          </ul>
          {product.price !== null && <div className="flex flex-wrap items-center gap-4">
            <div role="group" aria-label="Product quantity" className="flex items-center border border-[#d8cabb]">
              <button type="button" aria-label="Decrease quantity" disabled={quantity === 1} onClick={() => setQuantity((current) => current - 1)} className="grid size-12 cursor-pointer place-items-center disabled:cursor-not-allowed disabled:opacity-30"><Minus size={16} /></button>
              <output aria-label="Quantity" className="min-w-10 text-center">{quantity}</output>
              <button type="button" aria-label="Increase quantity" disabled={quantity === 99} onClick={() => setQuantity((current) => current + 1)} className="grid size-12 cursor-pointer place-items-center disabled:opacity-30"><Plus size={16} /></button>
            </div>
            <button type="button" onClick={() => { add(product.id, product.name, quantity); setConfirmation(`${quantity} ${quantity === 1 ? "item" : "items"} added to your bag.`); }} className="flex min-h-12 min-w-48 flex-1 cursor-pointer items-center justify-center gap-3 bg-[#980e0d] px-6 py-3 text-base font-medium text-white transition-colors hover:bg-[#780b0a]">
              <ShoppingBag size={18} aria-hidden="true" />Add to bag · {money(product.price * quantity)}
            </button>
          </div>}
          <p role="status" className="mt-4 min-h-6 text-sm text-[#78685c]">{confirmation}</p>
          <p className="mt-3 text-sm leading-6 text-[#78685c]">Explore our squishy collection. Checkout is not available yet.</p>
          <Link href="/store#collection" className="mt-8 inline-block text-sm underline underline-offset-4">Back to collection</Link>
        </section>
      </div>
    </main>
  );
}
