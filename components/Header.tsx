"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./Cart/CartProvider";
import { twMerge } from "tailwind-merge";
import Image from "next/image";

export function Header() {
  const { items, toggleCart } = useCart();
  const itemCount = items.reduce((sum, i) => sum + i.quantity, 0);
  const pathname = usePathname();

  return (
    <header className="flex justify-between items-center p-8 pb-0">
      {pathname.includes("/product/") ? (
        <Link
          href="/"
          className="text-sm text-fg-muted hover:text-fg transition-all duration-200 ease-in-out"
        >
          ← Go back
        </Link>
      ) : (
        <div />
      )}
      <button
        onClick={toggleCart}
        className="relative rounded-full w-12 h-12 transition-all duration-200 ease-in-out cursor-pointer text-fg hover:bg-white"
      >
        <Image
          className="m-auto"
          src={"/icons/cart.svg"}
          loading="eager"
          alt={"Basket"}
          width={20}
          height={20}
        />
        {itemCount > 0 && (
          <div className="absolute -top-1 -right-1 rounded-full w-5 h-5 flex bg-cta-primary text-on-cta-primary">
            <span className="m-auto text-xs">{itemCount}</span>
          </div>
        )}
      </button>
    </header>
  );
}
