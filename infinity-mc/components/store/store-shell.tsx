"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import { products, type Cart } from "@/lib/store-data";
import { StoreHeader } from "./store-header";
import { StoreFooter } from "./store-footer";
import { StoreCart } from "@/components/store/store-cart";

const StoreContext = createContext<{
  add: (id: string, name: string, quantity?: number) => void;
  message: string;
} | null>(null);

export function useStore() {
  const store = useContext(StoreContext);
  if (!store) throw new Error("Store components must be inside StoreShell");
  return store;
}

export function StoreShell({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [message, setMessage] = useState("");
  const count = Object.values(cart).reduce((sum, quantity) => sum + quantity, 0);
  const total = products.reduce((sum, product) => sum + (product.price ?? 0) * (cart[product.id] || 0), 0);

  function add(id: string, name: string, quantity = 1) {
    if (products.find((product) => product.id === id)?.price == null) return;
    setCart((current) => ({ ...current, [id]: (current[id] || 0) + quantity }));
    setMessage(`${name} added to your bag${quantity > 1 ? ` (${quantity})` : ""}.`);
  }

  return (
    <StoreContext.Provider value={{ add, message }}>
      <div className="flex-1 bg-[#fffdf9] text-[#38251b] [&_a:focus-visible]:outline-3 [&_button:focus-visible]:outline-3 [&_a:focus-visible]:outline-[#76532e] [&_button:focus-visible]:outline-[#76532e] [&_a:focus-visible]:outline-offset-4 [&_button:focus-visible]:outline-offset-4">
        <StoreHeader count={count} cartOpen={cartOpen} onToggleCart={() => setCartOpen((open) => !open)} />
        {children}
        <StoreCart cart={cart} cartOpen={cartOpen} count={count} total={total}
          onClose={() => setCartOpen(false)} onAdd={add}
          onRemove={(id) => setCart((current) => ({ ...current, [id]: Math.max(0, (current[id] || 0) - 1) }))} />
        <StoreFooter />
      </div>
    </StoreContext.Provider>
  );
}
