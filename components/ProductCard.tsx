"use client"

import Image from "next/image"
import { useCart } from "./CartProvider"
import Link from "next/link"

type Props = {
  id: string
  name: string
  image: string
  priceId: string
  priceAmount: number
  stock: number
}

export function ProductCard({ id, name, image, priceId, priceAmount, stock }: Props) {
  const { items, addItem, removeItem } = useCart()
  const quantity = items.find((i) => i.priceId === priceId)?.quantity ?? 0

  return (
    <div>
      <Image src={image} loading="eager" alt={name} width={400} height={400} style={{ width: "auto", height: "auto" }} />
      <Link href={`/product/${id}`}>{name}</Link>
      <p>{`£${(priceAmount / 100).toFixed(2)}`}</p>
      <div>
        <button onClick={() => removeItem(priceId)}>-</button>
        <span>{quantity}</span>
        <button
          onClick={() => addItem(priceId, name)}
          disabled={stock === 0 || quantity >= stock}
        >
          +
        </button>
      </div>
    </div>
  )
}
