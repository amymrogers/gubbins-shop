"use client";

import {
  createContext,
  useContext,
  useSyncExternalStore,
  ReactNode,
  useState,
  useEffect,
} from "react";
import { cartStore } from "@/lib/cartstore";

export type CartItem = {
  priceId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

type CartContext = {
  items: CartItem[];
  addItem: (priceId: string, name: string, image: string, price: number) => void;
  removeItem: (priceId: string) => void;
  checkout: () => Promise<void>;
  isOpen: boolean;
  toggleCart: () => void;
  openCart: () => void;
};

const CartContext = createContext<CartContext | null>(null);

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleCart = () => setIsOpen((prev) => !prev);
  const openCart = () => setIsOpen(true);

  // get cart from local storage (so it persists between sessions)
  const items = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );

  // stop scroll if the cart drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isOpen]);

  async function checkout() {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({ priceId: i.priceId, quantity: i.quantity })),
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error);
      return;
    }

    window.location.href = data.url;
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addItem: cartStore.addItem,
        removeItem: cartStore.removeItem,
        checkout,
        isOpen,
        toggleCart,
        openCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
