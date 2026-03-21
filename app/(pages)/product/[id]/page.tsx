import { ProductDetails } from "@/components/Products/ProductDetails"
import { getProduct } from "@/lib/stripe"
import { getProductImages, getProductStock } from "@/lib/supabase"

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const [product, stock, images] = await Promise.all([
    getProduct(id),
    getProductStock(id),
    getProductImages(id),
  ])

  return (
    <>
      <ProductDetails
        key={product.id}
        product={product}
        images={images}
        stock={stock}
      />
    </>
  )
}
