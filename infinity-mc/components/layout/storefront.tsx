"use client";

import { useState } from "react";
import { StoreBanner } from "@/components/store/store-banner";
import { StoreHero } from "@/components/store/store-hero";
import { ProductCollection } from "@/components/store/product-collection";
import { StoreStory } from "@/components/store/store-story";
import { useStore } from "@/components/store/store-shell";

export function Storefront() {
  const [category, setCategory] = useState("All products");
  const { add, message } = useStore();

  return (
    <main>
      <StoreBanner />
      <StoreHero />
      <ProductCollection category={category} message={message} onCategoryChange={setCategory} onAdd={add} />
      <StoreStory />
    </main>
  );
}
