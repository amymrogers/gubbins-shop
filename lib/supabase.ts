import { createClient } from "@supabase/supabase-js"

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
