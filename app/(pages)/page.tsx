import { ProductTable } from "@/components/Products/ProductTable"
import { getProducts } from "@/lib/stripe"
import { getAllProductStock } from "@/lib/supabase"
import Link from "next/link"

export default async function Page() {
  const products = await getProducts()
  const stockMap = await getAllProductStock()

  return (
    <>
      {/*<h1 className="text-4xl mb-2">Shop of Gubbins</h1>*/}
      <p className="text-fg mb-8">A collection of things I made with my brain and hands. Have a look, and if you really like something you can buy it and keep it forever.</p>
      <ProductTable products={products} stockMap={stockMap} />
    </>
  )
}
