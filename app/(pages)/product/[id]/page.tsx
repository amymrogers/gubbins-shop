import { ProductDetails } from "@/components/Products/ProductDetails"
import { getProduct } from "@/lib/stripe"
import { getProductImages } from "@/lib/supabase"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)
  const images = await getProductImages(id)

  return (
    <>
      <ProductDetails
        key={product.id}
        product={product}
        images={images}
      />
    </>
  )
}
