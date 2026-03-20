import Stripe from "stripe"
import { NextRequest, NextResponse } from "next/server"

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
      const currentStock = parseInt(product.metadata.stock ?? "0", 10)
      const quantity = item.quantity ?? 1

      await stripe.products.update(product.id, {
        metadata: { stock: String(Math.max(0, currentStock - quantity)) },
      })
    }
  }

  return NextResponse.json({ received: true })
}
