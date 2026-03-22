import Stripe from "stripe";
import { supabase } from "@/lib/supabase";

export async function recordOrder(
  session: Stripe.Checkout.Session,
  items: Stripe.LineItem[]
) {
  const { data: existing } = await supabase
    .from("orders")
    .select("id")
    .eq("stripe_session_id", session.id)
    .single();

  if (existing) return;

  const { data: order } = await supabase
    .from("orders")
    .insert({ stripe_session_id: session.id })
    .select("id")
    .single();

  if (!order) return;

  for (const item of items) {
    const product = item.price?.product as Stripe.Product;

    await supabase.from("order_items").insert({
      order_id: order.id,
      stripe_product_id: product.id,
      quantity: item.quantity ?? 1,
      price_at_purchase: item.price?.unit_amount ?? 0,
    });
  }
}
