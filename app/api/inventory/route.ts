import Stripe from "stripe"
import { NextRequest, NextResponse } from "next/server"
import { supabase } from "@/lib/supabase"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: NextRequest) {
  const body = await req.text()
  const signature = req.headers.get("stripe-signature")!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session
    const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
      expand: ["data.price.product"],
    })

    for (const item of lineItems.data) {
      const product = item.price?.product as Stripe.Product
      const quantity = item.quantity ?? 1

      const { data: current } = await supabase
        .from("products")
        .select("stock")
        .eq("stripe_product_id", product.id)
        .single()

      if (current) {
        await supabase
          .from("products")
          .update({ stock: Math.max(0, current.stock - quantity) })
          .eq("stripe_product_id", product.id)
      }
    }
  }

  return NextResponse.json({ received: true })
}
