import Stripe from "stripe";
import { supabase } from "@/lib/supabase";

export async function updateStock(items: Stripe.LineItem[]) {
  for (const item of items) {
    const product = item.price?.product as Stripe.Product;
    const quantity = item.quantity ?? 1;

    const { data: current } = await supabase
      .from("products")
      .select("stock")
      .eq("stripe_product_id", product.id)
      .single();

    if (current) {
      await supabase
        .from("products")
        .update({ stock: Math.max(0, current.stock - quantity) })
        .eq("stripe_product_id", product.id);
    }
  }
}
