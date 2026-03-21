import { createClient } from "@supabase/supabase-js"

export type StockRecord = Record<string, number>

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SECRET_KEY!
)

export async function getProductImages(stripeProductId: string):Promise<string[]> {
  const { data } = await supabase
    .from("product_images")
    .select("url, sort_order")
    .eq("stripe_product_id", stripeProductId)
    .order("sort_order", { ascending: true })

  return (data ?? []).map((row) => row.url)
}

export async function getProductStock(stripeProductId: string): Promise<number> {
  const { data } = await supabase
    .from("products")
    .select("stock")
    .eq("stripe_product_id", stripeProductId)
    .single()

  return data?.stock ?? 0
}

export async function getAllProductStock(): Promise<StockRecord> {
  const { data } = await supabase
    .from("products")
    .select("stripe_product_id, stock")

  const stockMap: Record<string, number> = {}
  for (const row of data ?? []) {
    stockMap[row.stripe_product_id] = row.stock
  }
  return stockMap
}
