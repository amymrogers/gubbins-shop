"use client";

import Image from "next/image";
import { useCart } from "../Cart/CartProvider";
import Link from "next/link";
import type { ProductWithPrice } from ".";
import { twMerge } from "tailwind-merge";

export function ProductCard({ product }: { product: ProductWithPrice }) {
  const { items, addItem, openCart } = useCart();
  const priceId = product.default_price.id;
  const quantity = items.find((i) => i.priceId === priceId)?.quantity ?? 0;
  const stock = parseInt(product.metadata.stock ?? "0", 10);
  const tags = product.metadata.tags ? JSON.parse(product.metadata.tags) : [];

  const isOutOfStock = stock === 0;
  const maxReached = isOutOfStock || quantity >= stock;

  // price so i can style them differently
  const pounds = Math.floor((product.default_price.unit_amount ?? 0) / 100);
  const pence = ((product.default_price.unit_amount ?? 0) % 100)
    .toString()
    .padStart(2, "0");

  return (
    <div className="flex flex-col">
      {/* image and tag */}
      <div className="relative">
        <div className="overflow-hidden rounded-xl aspect-8/6 bg-surface">
          <Image
            src={product.images[0]}
            className={twMerge(
              "w-full h-full object-cover transition-all duration-300 ease-out hover:scale-105 hover:brightness-110",
              isOutOfStock && "saturate-40 opacity-30",
            )}
            loading="eager"
            alt={product.name}
            width={400}
            height={400}
          />
        </div>
        {isOutOfStock && (
          <div className="bg-primary-dark text-primary-light absolute top-4 -right-3 px-2 py-1 rounded text-xs tracking-widest font-mono uppercase font-medium">
            Sold out!
          </div>
        )}
      </div>
      {/* title and tags */}
      <Link
        className="mt-2 mb-1 text-2xl tracking-tight font-bold font-serif text-link-primary hover:text-link-primary-hover hover:underline decoration-link-primary-decoration transition-all duration-250"
        href={`/product/${product.id}`}
      >
        {product.name}
      </Link>
      <div className="flex gap-1">
        <span className="text-sm font-mono text-fg-muted">
          {tags.join(" · ")}
        </span>
      </div>
      {/* price and button*/}
      <div className="flex justify-between items-baseline">
        <p className="text-xl font-medium mt-4">
          £{pounds}
          <span className="text-sm">.{pence}</span>
        </p>

        {!isOutOfStock && (
          <button
            className={twMerge(
              "rounded-lg px-5 py-2",
              maxReached
                ? "bg-cta-secondary"
                : "cursor-pointer text-on-cta-primary bg-cta-primary hover:bg-cta-primary-hover transition-all duration-200 ease-in-out",
            )}
            onClick={() => {
              addItem(
                priceId,
                product.name,
                product.images[0],
                product.default_price.unit_amount ?? 0,
              );
              openCart();
            }}
            disabled={maxReached}
          >
            Add to basket
          </button>
        )}
      </div>
    </div>
  );
}
