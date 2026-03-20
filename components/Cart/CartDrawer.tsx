"use client";

import { twMerge } from "tailwind-merge";
import { CartItem, useCart } from "./CartProvider";
import Image from "next/image";

export function CartDrawerItem(item: CartItem) {
  const { addItem, removeItem } = useCart();

  return (
    <div className="flex justify-start items-center gap-4 rounded-xl p-4 border border-border">
      {/* image */}
      <div className="overflow-hidden rounded-xl w-24 h-24 shrink-0">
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
        <p className="text-lg">{item.name}</p>
        <p className="font-bold text-xl tracking-tight">{`£${((item.price * item.quantity) / 100).toFixed(2)}`}</p>
      </div>
      {/* actions */}
      <div className="h-full flex flex-col items-center justify-between">
        <button className="h-8 w-8 rounded-full hover:bg-surface cursor-pointer transition-all duration-200 ease-in-out" onClick={() => addItem(item.priceId, item.name, item.image, item.price)}>+</button>
        <p className="text-lg">{item.quantity}</p>
        <button className="h-8 w-8 rounded-full hover:bg-surface cursor-pointer transition-all duration-200 ease-in-out" onClick={() => removeItem(item.priceId)}>-</button>
      </div>

    </div>
  );
}

export function CartDrawer() {
  const { items, isOpen, toggleCart, checkout } = useCart();
  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-gb-vdark/70 z-40"
          onClick={toggleCart}
        />
      )}
      <div
        className={twMerge(
          "fixed top-0 right-0 h-full w-full max-w-125 bg-surface-raised shadow-xl z-50 p-6 flex flex-col transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex justify-between items-center mb-4">
          <h2>Your basket</h2>
          <button className="cursor-pointer" onClick={toggleCart}>✕</button>
        </div>

        {items.length === 0 ? (
          <p className="text-fg-muted">Your basket is empty.</p>
        ) : (
          <>
            <ul className="flex flex-col gap-2 flex-1 overflow-y-auto">
              {items.map((item) => (
                <li key={item.priceId}>
                  <CartDrawerItem {...item} />
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between items-center">
              <span className="font-bold">
                Total: £{(total / 100).toFixed(2)}
              </span>
              <button
                className="px-4 py-2 bg-cta-primary text-on-cta-primary rounded-button hover:bg-cta-primary-hover"
                onClick={checkout}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
