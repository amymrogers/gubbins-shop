"use client";

import { useCart } from "../Cart/CartProvider";
import type { ProductWithPrice } from ".";
import { twMerge } from "tailwind-merge";
import { ProductDetailsImages } from "./ProductDetailsImages";

export function ProductDetails({
  product,
  images,
  stock,
}: {
  product: ProductWithPrice;
  images: string[];
  stock: number;
}) {
  const { items, addItem, openCart } = useCart();
  const priceId = product.default_price.id;
  const quantity = items.find((i) => i.priceId === priceId)?.quantity ?? 0;
  const tags = product.metadata.tags ? JSON.parse(product.metadata.tags) : [];

  const isOutOfStock = stock === 0;
  const maxReached = isOutOfStock || quantity >= stock;

  const pounds = Math.floor((product.default_price.unit_amount ?? 0) / 100);
  const pence = ((product.default_price.unit_amount ?? 0) % 100)
    .toString()
    .padStart(2, "0");

  return (
    <div className="flex flex-col md:flex-row gap-12">
      {/* image */}
      <ProductDetailsImages
        mainImage={product.images[0]}
        images={images}
        name={product.name}
        isOutOfStock={isOutOfStock}
      />

      {/* content */}
      <div className="flex-1 flex flex-col">
        <p className="text-3xl font-medium">
          £{pounds}
          <span className="text-xl">.{pence}</span>
        </p>

        <h1 className="text-3xl tracking-tight font-bold font-serif text-fg">
          {product.name}
        </h1>
        <span className="text-sm font-mono text-fg-muted mt-1">
          {tags.join(" · ")}
        </span>

        {product.description && (
          <p className="mt-4 text-fg-muted leading-relaxed">
            {product.description}
          </p>
        )}

        {!isOutOfStock && (
          <button
            className={twMerge(
              "rounded-button px-5 py-2 mt-6 w-fit",
              maxReached
                ? "cursor-not-allowed bg-cta-disabled text-on-cta-disabled"
                : "cursor-pointer text-on-cta-primary bg-cta-primary hover:bg-cta-primary-hover transition-all duration-200 ease-in-out",
            )}
            onClick={() => {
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
            Add to basket
          </button>
        )}
      </div>
    </div>
  );
}
