"use client";

import { useCart } from "./CartProvider";

export function Cart() {
  const { items, checkout } = useCart();

  if (items.length === 0) return null;

  return (
    <div>
      <h2>Cart</h2>
      <ul>
        {items.map((item) => (
          <li key={item.priceId}>
            {item.name} x {item.quantity}
          </li>
        ))}
      </ul>
      <button onClick={checkout}>Checkout</button>
    </div>
  );
}
