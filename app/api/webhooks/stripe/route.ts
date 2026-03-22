import Stripe from "stripe";
import { NextRequest, NextResponse } from "next/server";
import { recordOrder } from "@/lib/orders";
import { updateStock } from "@/lib/inventory";
import { sendConfirmationEmail } from "@/lib/email";
import { sendOrderNotification } from "@/lib/emails";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
      expand: ["data.price.product"],
    });

    await recordOrder(session, lineItems.data);
    await updateStock(lineItems.data);
    await sendConfirmationEmail(session, lineItems.data);
    await sendOrderNotification(session, lineItems.data);
  }

  return NextResponse.json({ received: true });
}
