import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function getProducts() {
  const products = await stripe.products.list({
    active: true,
    expand: ["data.default_price"],
  })

  const filtered = products.data.filter(
    (product): product is Stripe.Product & { default_price: Stripe.Price } =>
      typeof product.default_price === "object" && product.default_price !== null
  )

  return JSON.parse(JSON.stringify(filtered))
}

export async function getProduct(id: string) {
  const product = await stripe.products.retrieve(id, {
    expand: ["default_price"],
  });

  if (typeof product.default_price !== "object" || !product.default_price) {
    throw new Error("Product has no price");
  }

  return JSON.parse(JSON.stringify(product))
}
