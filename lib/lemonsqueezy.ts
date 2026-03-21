export type LemonSqueezyRawProduct = {
  id: string;
  attributes: {
    name: string;
    description: string;
    price: number;
    large_thumb_url: string;
    buy_now_url: string;
  };
};

export type LemonSqueezyProduct = {
  id: string;
  name: string;
  desc: string;
  price: number;
  thumbnailUrl: string;
  buyNowUrl: string;
};

export async function getLemonSqueezyProducts(): Promise<
  LemonSqueezyProduct[]
> {
  const res = await fetch("https://api.lemonsqueezy.com/v1/products", {
    headers: {
      Authorization: `Bearer ${process.env.LEMONSQUEEZY_API_KEY}`,
      Accept: "application/vnd.api+json",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const json = await res.json();

  return json.data.map((product: LemonSqueezyRawProduct) => ({
    id: product.id,
    name: product.attributes.name,
    description: product.attributes.description,
    price: product.attributes.price,
    thumbnailUrl: product.attributes.large_thumb_url,
    buyNowUrl: product.attributes.buy_now_url,
  }));
}
