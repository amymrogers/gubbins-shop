import { redirect } from "next/navigation";
import Stripe from "stripe";
import { supabase } from "@/lib/supabase";
import { sendConfirmationEmail } from "@/lib/email";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;

  if (!session_id) redirect("/");

  // Check if order already recorded (prevents double-processing on refresh)
  const { data: existingOrder } = await supabase
    .from("orders")
    .select("id")
    .eq("stripe_session_id", session_id)
    .single();

  if (!existingOrder) {
    const lineItems = await stripe.checkout.sessions.listLineItems(session_id, {
      expand: ["data.price.product"],
    });

    // Create order
    const { data: order } = await supabase
      .from("orders")
      .insert({ stripe_session_id: session_id })
      .select("id")
      .single();

    if (order) {
      for (const item of lineItems.data) {
        const product = item.price?.product as Stripe.Product;
        const quantity = item.quantity ?? 1;

        // Create order item
        await supabase.from("order_items").insert({
          order_id: order.id,
          stripe_product_id: product.id,
          quantity,
          price_at_purchase: item.price?.unit_amount ?? 0,
        });

        // Decrement stock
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
  }

  const session = await stripe.checkout.sessions.retrieve(session_id);
  const lineItems = await stripe.checkout.sessions.listLineItems(session_id, {
    expand: ["data.price.product"],
  });
  await sendConfirmationEmail(session, lineItems.data);

  return (
    <main>
      <h1>Thanks for your order!</h1>
      <p>Your order has been confirmed.</p>
    </main>
  );
}
