"use client"

import Link from "next/link"

const footerLinkStyle = "text-sm tracking-tight text-link-primary hover:text-link-primary-hover hover:underline decoration-link-primary-decoration transition-all duration-250"


export function Footer() {

  return (
    <footer className="flex gap-3 justify-end items-center  p-8 pt-0">
      <Link className={footerLinkStyle} href="/">Shop</Link>
      <Link className={footerLinkStyle} href="/policy">Policy</Link>
      <Link className={footerLinkStyle} href="https://amyrogers.design">More about Amy</Link>
    </footer>
  )
}
