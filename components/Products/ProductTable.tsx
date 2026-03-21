"use client"
import { useState } from "react"
import { ProductWithPrice } from "."
import { ProductCard } from "./ProductCard"
import { twMerge } from "tailwind-merge"
import { StockRecord } from "@/lib/supabase"

const CATEGORIES = ["everything", "earrings", "test", "banana"]

export function ProductTable({ products, stockMap }: { products: ProductWithPrice[], stockMap: StockRecord }) {
  const [activeCategory, setActiveCategory] = useState("everything")

  const filtered = activeCategory === "everything"
    ? products
    : products.filter((product) => {
        const tags: string[] = product.metadata.tags ? JSON.parse(product.metadata.tags) : []
        return tags.includes(activeCategory)
      })

  return (
    <div className="flex flex-col gap-6">
      {/* tags */}
      <div className="flex gap-2 justify-center w-fit">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={twMerge(
              "px-3 py-1 rounded-lg text-sm font-mono transition-all duration-200 ease-in-out",
              activeCategory === category
                ? "bg-cta-tab-active text-on-cta-tab-active"
                : "bg-cta-tab text-on-cta-tab hover:bg-cta-tab-hover cursor-pointer"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-fg-muted">Nothing found :(</p>
      ) : (
        <div className="flex flex-col sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              stock={stockMap[product.id]}
            />
          ))}
        </div>
      )}
    </div>
  )
}
