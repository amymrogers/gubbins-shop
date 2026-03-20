"use client"

import { createContext, useContext, useSyncExternalStore, ReactNode } from "react"
import { cartStore } from "@/lib/cartstore"

type CartItem = { priceId: string, name: string, quantity: number }
type CartContext = {
  items: CartItem[]
  addItem: (priceId: string, name: string) => void
  removeItem: (priceId: string) => void
  checkout: () => Promise<void>
}

const CartContext = createContext<CartContext | null>(null)

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error("useCart must be used within CartProvider")
  return context
}

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot
  )

  async function checkout() {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({ priceId: i.priceId, quantity: i.quantity })),
      }),
    })

    const data = await res.json()

    if (!res.ok) {
      alert(data.error)
      return
    }

    window.location.href = data.url
  }

  return (
    <CartContext.Provider value={{ items, addItem: cartStore.addItem, removeItem: cartStore.removeItem, checkout }}>
      {children}
    </CartContext.Provider>
  )
}
