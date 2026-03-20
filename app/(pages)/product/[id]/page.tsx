import { ProductCard } from "@/components/ProductCard"
import { getProduct } from "@/lib/stripe"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)

  return (
    <main>
      <ProductCard
        id={product.id}
        name={product.name}
        image={product.images[0]}
        priceId={typeof product.default_price === "object" ? product.default_price.id : ""}
        priceAmount={typeof product.default_price === "object" ? product.default_price.unit_amount ?? 0 : 0}
        stock={product.metadata.stock as unknown as number}
      />
    </main>
  )
}
