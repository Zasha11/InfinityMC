"use client";

import { useState } from "react";
import { StoreHero } from "@/components/ui/store/store-hero";
import { ProductCollection } from "@/components/ui/store/product-collection";
import { StoreStory } from "@/components/ui/store/store-story";
import { useStore } from "@/components/ui/store/store-shell";

export function Storefront() {
  const [category, setCategory] = useState("All products");
  const { add, message } = useStore();

  return (
    <main>
      <StoreHero />
      <ProductCollection category={category} message={message} onCategoryChange={setCategory} onAdd={add} />
      <StoreStory />
    </main>
  );
}
