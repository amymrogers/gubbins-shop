"use client";

import Image from "next/image";
import { useCart } from "../Cart/CartProvider";
import Link from "next/link";
import type { ProductWithPrice } from ".";
import { twMerge } from "tailwind-merge";

export function ProductCard({ product, stock }: { product: ProductWithPrice, stock: number }) {
  const { items, addItem, openCart } = useCart();
  const priceId = product.default_price.id;
  const quantity = items.find((i) => i.priceId === priceId)?.quantity ?? 0;

  const isOutOfStock = stock === 0;
  const maxReached = isOutOfStock || quantity >= stock;

  const pounds = Math.floor((product.default_price.unit_amount ?? 0) / 100);
  const pence = ((product.default_price.unit_amount ?? 0) % 100)
    .toString()
    .padStart(2, "0");

  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex flex-col items-center gap-2"
    >
      {/* image and quick-add button */}
      <div className="relative w-full">
        <div className={twMerge("overflow-hidden aspect-8/6 bg-surface rounded-lg border",
          isOutOfStock ? "border-border-dark/60" : "border-border-dark")}>
          <Image
            src={product.images[0]}
            className={twMerge(
              "w-full h-full object-cover transition-all duration-300 ease-out group-hover:scale-105 group-hover:brightness-110",
              isOutOfStock && "saturate-40 opacity-30",
            )}
            loading="eager"
            alt={product.name}
            width={400}
            height={400}
          />
        </div>
        {isOutOfStock ? (
          <div className="bg-label text-on-label absolute top-4 -right-3 px-2 py-1 rounded text-xs tracking-widest font-mono uppercase font-medium">
            Sold out!
          </div>
        ) : (
          <button
            className={twMerge(
              "absolute bottom-3 right-3 rounded-full w-12 h-12 opacity-0 translate-x-1 group-hover:translate-x-0 transition-all duration-200 ease-in-out",
              maxReached
                ? "cursor-not-allowed bg-cta-disabled group-hover:opacity-50"
                : "cursor-pointer text-fg group-hover:opacity-100 bg-white hover:scale-105 hover:bg-cta-secondary",
            )}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              addItem(
                priceId,
                product.name,
                product.images[0],
                product.default_price.unit_amount ?? 0,
                stock,
              );
              openCart();
            }}
            disabled={maxReached}
          >
              <Image
              className="m-auto"
              src={'/icons/add-to-cart.svg'}
              loading="eager"
              alt={product.name}
              width={20}
              height={20}
            />
          </button>
        )}
      </div>

      {/* title and price */}
      <div className="w-full flex justify-between items-start">
        <div className="flex-1 flex flex-col">
          <span className="text-sm text-fg-muted">
            {product.name}
          </span>
          <p className="font-medium text-fg">
            £{pounds}
            <span className="text-sm">.{pence}</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
