"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCart } from "./Cart/CartProvider"

export function Header() {
  const { items, toggleCart } = useCart()
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0)
  const pathname = usePathname()

  return (
    <header className="flex justify-between items-center p-8 pb-0">
      {pathname.includes("/product/") ? (
        <Link href="/" className="text-sm text-fg-muted hover:text-fg transition-all duration-200 ease-in-out">← Go back</Link>
      ) : (
        <div />
      )}
      <button onClick={toggleCart} className="cursor-pointer flex gap-2 rounded bg-surface px-4 py-2 items-center">
        <span>Basket</span>
        {itemCount > 0 && (
          <span className="bg-cta-primary text-on-cta-primary text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {itemCount}
          </span>
        )}
      </button>
    </header>
  )
}
