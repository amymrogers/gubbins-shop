"use client";

import { twMerge } from "tailwind-merge";
import { useCart } from "./CartProvider";
import Image from "next/image";
import { CartItem } from "@/lib/cartstore";
import { useState } from "react";

export function CartDrawerItem(item: CartItem) {
  const { addItem, removeItem } = useCart();

  const total = item.price * item.quantity;
  const pounds = Math.floor((total ?? 0) / 100);
  const pence = ((total ?? 0) % 100).toString().padStart(2, "0");

  const maxReached = item.quantity >= item.stock;

  return (
    <div className="flex justify-start items-center gap-4 rounded-xl p-3 border border-border">
      {/* image */}
      <div className="overflow-hidden rounded-lg w-24 h-24 shrink-0">
        <Image
          src={item.image}
          className="w-full h-full object-cover"
          loading="eager"
          alt={item.name}
          width={400}
          height={400}
        />
      </div>
      {/* details */}
      <div className="flex-1">
        <p className="text-sm text-fg-muted">{item.name}</p>
        <p className="font-medium text-fg">
          £{pounds}
          <span className="text-sm">.{pence}</span>
        </p>
      </div>
      {/* actions */}
      <div className="h-full flex flex-col items-center justify-between">
        <button
          className={twMerge(
            "h-8 w-8 rounded-full transition-all duration-200 ease-in-out",
            maxReached ? "opacity-30" : "hover:bg-surface cursor-pointer",
          )}
          onClick={() =>
            addItem(item.priceId, item.name, item.image, item.price, item.stock)
          }
          disabled={maxReached}
        >
          +
        </button>
        <p className="text-lg">{item.quantity}</p>
        <button
          className="h-8 w-8 rounded-full hover:bg-surface cursor-pointer transition-all duration-200 ease-in-out"
          onClick={() => removeItem(item.priceId)}
        >
          -
        </button>
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { items, isOpen, toggleCart, checkout } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <>
      <div
        className={twMerge(
          "fixed inset-0 bg-bg-modal z-40 transition-opacity duration-300 ease-in-out",
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none",
        )}
        onClick={toggleCart}
      />
      <div
        className={twMerge(
          "fixed top-0 right-0 h-full w-full max-w-125 bg-surface-raised shadow-xl z-50 px-6 py-5 flex flex-col overflow-hidden transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex justify-between items-center mb-4">
          <h2>Your basket</h2>
          <button
            className={twMerge(
              "rounded-full w-8 h-8 transition-all duration-200 ease-in-out",
              "cursor-pointer text-fg group-hover:opacity-100 bg-white hover:scale-105 hover:bg-cta-secondary/40",
            )}
            onClick={toggleCart}
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p className="text-fg-muted">Your basket is empty.</p>
        ) : (
          <>
            <ul className="flex flex-col gap-2 flex-1 min-h-0 overflow-y-auto">
              {items.map((item) => (
                <li key={item.priceId}>
                  <CartDrawerItem {...item} />
                </li>
              ))}
            </ul>
            <div className="w-full pt-4 flex flex-col items-stretch">
              {/* total */}
              <div className="flex justify-between">
                <span className="text-lg">Subotal:</span>
                <span className="text-lg font-medium">
                  £{(total / 100).toFixed(2)}
                </span>
              </div>
              {/* disclaimer */}
              <p className="text-fg-muted text-xs text-pretty">
                This total does not include postage, which you can select on the
                next screen.
              </p>
              <button
                className="cursor-pointer mt-4 px-6 py-4 bg-cta-primary text-on-cta-primary rounded-button hover:bg-cta-primary-hover"
                onClick={() => {
                  setIsLoading(true);
                  checkout();
                }}
              >
                  {isLoading ? "Loading.." : "Checkout"}
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
