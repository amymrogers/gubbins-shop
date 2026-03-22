import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { allowedCountries, shippingOptions } from "@/lib/stripe/config";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const { items } = await req.json();

  // Check stock
  for (const item of items) {
    const price = await stripe.prices.retrieve(item.priceId, {
      expand: ["product"],
    });
    const product = price.product as Stripe.Product;

    const { data } = await supabase
      .from("products")
      .select("stock")
      .eq("stripe_product_id", product.id)
      .single();

    if (!data || item.quantity > data.stock) {
      return NextResponse.json(
        {
          error: `Not enough stock for ${product.name}. Only ${data?.stock ?? 0} left.`,
        },
        { status: 400 },
      );
    }
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    shipping_address_collection: { allowed_countries: allowedCountries },
    shipping_options: shippingOptions,
    line_items: items.map((item: { priceId: string; quantity: number }) => ({
      price: item.priceId,
      quantity: item.quantity,
    })),
    success_url: `${req.nextUrl.origin}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${req.nextUrl.origin}/`,
  });

  return NextResponse.json({ url: session.url });
}
