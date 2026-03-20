import Stripe from "stripe"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function getProducts() {
  const products = await stripe.products.list({
    active: true,
    expand: ["data.default_price"],
  })

  // only return products with a price
  return products.data.filter(
    (product): product is Stripe.Product & { default_price: Stripe.Price } =>
      typeof product.default_price === "object" && product.default_price !== null
  )
}

export async function getProduct(id: string) {
  const product = await stripe.products.retrieve(id, {
    expand: ["default_price"],
  });

  if (typeof product.default_price !== "object" || !product.default_price) {
    throw new Error("Product has no price");
  }

  // only return if the product has a price set
  return product as Stripe.Product & { default_price: Stripe.Price };
}
