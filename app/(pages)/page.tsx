import { Cart } from "@/components/Cart"
import { ProductCard } from "@/components/ProductCard"
import { getProducts } from "@/lib/stripe"

export default async function Page() {
  const products = await getProducts()

  return (
    <main>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          id={product.id}
          name={product.name}
          image={product.images[0]}
          priceId={typeof product.default_price === "object" ? product.default_price.id : ""}
          priceAmount={typeof product.default_price === "object" ? product.default_price.unit_amount ?? 0 : 0}
          // this is a number i will set in the backend
          stock={product.metadata.stock as unknown as number}
        />
      ))}

      <Cart/>

    </main>
  )
}
