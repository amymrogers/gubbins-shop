"use client";

import Image from "next/image";
import { useCart } from "../Cart/CartProvider";
import type { ProductWithPrice } from ".";
import { twMerge } from "tailwind-merge";

export function ProductDetails({ product }: { product: ProductWithPrice }) {
  const { items, addItem, openCart } = useCart();
  const priceId = product.default_price.id;
  const quantity = items.find((i) => i.priceId === priceId)?.quantity ?? 0;
  const stock = parseInt(product.metadata.stock ?? "0", 10);
  const tags = product.metadata.tags ? JSON.parse(product.metadata.tags) : [];

  const isOutOfStock = stock === 0;
  const maxReached = isOutOfStock || quantity >= stock;

  const pounds = Math.floor((product.default_price.unit_amount ?? 0) / 100);
  const pence = ((product.default_price.unit_amount ?? 0) % 100)
    .toString()
    .padStart(2, "0");

  return (
    <div className="flex gap-8">
      {/* image */}
      <div className="relative flex-1">
        <div className="overflow-hidden rounded-xl aspect-square bg-surface">
          <Image
            src={product.images[0]}
            className={twMerge(
              "w-full h-full object-cover",
              isOutOfStock && "saturate-40 opacity-30",
            )}
            loading="eager"
            alt={product.name}
            width={800}
            height={600}
          />
        </div>
        {isOutOfStock && (
          <div className="bg-primary-dark text-primary-light absolute top-4 -right-3 px-2 py-1 rounded text-xs tracking-widest font-mono uppercase font-medium">
            Sold out!
          </div>
        )}
      </div>

      {/* content */}
      <div className="flex-1 flex flex-col">
        <h1 className="text-3xl tracking-tight font-bold font-serif text-fg">
          {product.name}
        </h1>
        <span className="text-sm font-mono text-fg-muted mt-1">
          {tags.join(" · ")}
        </span>

        <p className="text-xl font-medium mt-4">
          £{pounds}
          <span className="text-sm">.{pence}</span>
        </p>

        {product.description && (
          <p className="mt-4 text-fg-muted leading-relaxed">
            {product.description}
          </p>
        )}

        {!isOutOfStock && (
          <button
            className={twMerge(
              "rounded-lg px-5 py-2 mt-6 w-fit",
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
