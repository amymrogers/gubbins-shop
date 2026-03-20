import { ProductDetails } from "@/components/Products/ProductDetails"
import { getProduct } from "@/lib/stripe"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)

  return (
    <>
      <ProductDetails
        key={product.id}
        product={product}
      />
    </>
  )
}
