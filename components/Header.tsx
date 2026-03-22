"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./Cart/CartProvider";
import Image from "next/image";

const footerLinkStyle =
  "text-sm tracking-tight text-link-primary hover:text-link-primary-hover hover:underline decoration-link-primary-decoration transition-all duration-250";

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
        <div/>
      )}

      {/* right */}
      <div className="flex items-center justify-end gap-3">
        <Link className={footerLinkStyle} href="/">
          Shop
        </Link>
        <Link className={footerLinkStyle} href="/notion">
          Notion
        </Link>
        <Link className={footerLinkStyle} href="/policy">
          Policy
        </Link>
        <Link className={footerLinkStyle} href="/about">
          About
        </Link>

        <button
          onClick={toggleCart}
          className="relative rounded-full bg-white/30 w-10 h-10 transition-all duration-200 ease-in-out cursor-pointer text-fg hover:bg-white"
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
            <div className="absolute -top-2 -right-2 rounded-full w-5 h-5 flex bg-on-cta-secondary text-cta-secondary">
              <span className="m-auto text-xs">{itemCount}</span>
            </div>
          )}
        </button>
      </div>
    </header>
  );
}
