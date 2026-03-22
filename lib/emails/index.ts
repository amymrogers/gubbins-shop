import { Resend } from "resend";
import Stripe from "stripe";
import OrderConfirmation from "@/emails/OrderConfirmation";
import OrderNotification from "@/emails/OrderNotification";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function sendConfirmationEmail(
  session: Stripe.Checkout.Session,
  items: Stripe.LineItem[]
) {
  const email = session.customer_details?.email;
  if (!email) return;

  try {
    const result = await resend.emails.send({
      from: "Gubbins <orders@gubbins.studio>",
      to: email,
      subject: "Order confirmed!",
      react: OrderConfirmation({ items, details: session.customer_details }),
    });
    console.log("Email sent:", result);
  } catch (err) {
    console.error("Email failed:", err);
  }
}

export async function sendOrderNotification(
  session: Stripe.Checkout.Session,
  items: Stripe.LineItem[],
) {
  try {
    await resend.emails.send({
      from: "Gubbins <orders@gubbins.studio>",
      to: "amy@gubbins.studio", // or whatever your email is
      subject: `New order from ${session.customer_details?.name ?? "a customer"}`,
      react: OrderNotification({
        items,
        email: session.customer_details?.email ?? null,
        details: session.collected_information,
      }),
    });
  } catch (err) {
    console.error("Notification email failed:", err);
  }
}
